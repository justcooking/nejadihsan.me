import { useCallback, useEffect, useRef, useState } from 'react';
import { usePreferences } from '../../context/PreferencesContext';
import { cn } from '../../lib/utils';
import { useSmoothScroll } from '../providers/SmoothScrollProvider';

type GearNumber = 0 | 1 | 2 | 3 | 4 | 5 | 6;

interface SectionDot {
  id: string;
  label: string;
  href: string;
  fallbackHref?: string;
}

const SECTION_DOTS: readonly SectionDot[] = [
  { id: 'hero', label: 'Overview', href: '#hero' },
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'mind', label: 'Mind & Logic', href: '#mind' },
  { id: 'craft', label: 'Craft', href: '#craft' },
  {
    id: 'off-clock',
    label: 'Off-Clock',
    href: '#off-clock',
    fallbackHref: '#telemetry',
  },
] as const;

/* -------------------------------------------------------------------------- */
/* 6-Speed Sequential Transmission & RPM Physics Constants                    */
/* -------------------------------------------------------------------------- */

const IDLE_RPM = 1150;
const MAX_RPM = 12000;
const PRE_REDLINE_RPM = 9500;
const UPSHIFT_RPM = 9800;
const REDLINE_RPM = 10500;
const LIMITER_CEILING_RPM = 11850;
const LIMITER_BOUNCE_RPM = 110;
const DOWNSHIFT_RPM = 3100;

const UPSHIFT_COOLDOWN_MS = 160;
const DOWNSHIFT_COOLDOWN_MS = 140;
const REV_MATCH_BLIP_RPM = 750;
const REV_MATCH_DECAY_MS = 110;
const NEUTRAL_HOLD_MS = 420;
const STANDBY_SETTLE_MS = 600;

const GEAR_RATIOS: Record<GearNumber, number> = {
  0: 0,
  1: 3.25,
  2: 2.32,
  3: 1.78,
  4: 1.44,
  5: 1.21,
  6: 1.04,
};

const TOTAL_SEGMENTS = 24;
const AMBER_START_INDEX = 18;
const REDLINE_START_INDEX = 20; // Top 4 segments (20..23)

interface PhysicsState {
  gear: GearNumber;
  speedPxPerSec: number;
  displayVelocity: number;
  rpm: number;
  blipRpm: number;
  lastShiftAt: number;
  lowSpeedSince: number | null;
  neutralSince: number | null;
  prevScrollY: number;
  lastTickAt: number;
  running: boolean;
}

function formatGear(gear: GearNumber): string {
  return gear === 0 ? 'N' : String(gear);
}

function getSegmentFill(index: number): string {
  if (index >= REDLINE_START_INDEX) return 'var(--danger-stroke)';
  if (index >= AMBER_START_INDEX) return 'var(--warn-stroke)';
  return 'var(--accent-safety)';
}

function getSegmentIdleOpacity(index: number): string {
  return index >= REDLINE_START_INDEX ? '0.26' : '0.14';
}

export function ScrollTachometer() {
  const { calmMode } = usePreferences();
  const { scrollTo } = useSmoothScroll();
  const [activeSectionId, setActiveSectionId] = useState<string>('hero');

  // Direct DOM refs for 60fps zero-re-render telemetry updates
  const gearTextRef = useRef<HTMLSpanElement | null>(null);
  const shiftLedRef = useRef<HTMLSpanElement | null>(null);
  const velBarRef = useRef<HTMLDivElement | null>(null);
  const velTextRef = useRef<HTMLSpanElement | null>(null);
  const rpmTextRef = useRef<HTMLSpanElement | null>(null);
  const segmentRefs = useRef<(SVGRectElement | null)[]>(
    Array.from({ length: TOTAL_SEGMENTS }, () => null)
  );

  const rafIdRef = useRef<number | null>(null);
  const physicsRef = useRef<PhysicsState>({
    gear: 0,
    speedPxPerSec: 0,
    displayVelocity: 0,
    rpm: 0,
    blipRpm: 0,
    lastShiftAt: 0,
    lowSpeedSince: null,
    neutralSince: null,
    prevScrollY: 0,
    lastTickAt: 0,
    running: false,
  });

  const paintCluster = useCallback(
    (gear: GearNumber, displayVelocity: number, rpm: number, now: number) => {
      // Gear readout
      if (gearTextRef.current) {
        const nextGearText = formatGear(gear);
        if (gearTextRef.current.textContent !== nextGearText) {
          gearTextRef.current.textContent = nextGearText;
        }
        gearTextRef.current.style.color =
          rpm >= REDLINE_RPM
            ? 'var(--danger-ink)'
            : gear === 0
              ? 'var(--accent-safety)'
              : 'var(--text-primary)';
      }

      // Shift-Light LED pill
      if (shiftLedRef.current) {
        if (rpm >= REDLINE_RPM) {
          const pulse = 0.55 + 0.45 * Math.sin(now * 0.045);
          shiftLedRef.current.style.backgroundColor = 'var(--danger-stroke)';
          shiftLedRef.current.style.opacity = pulse.toFixed(2);
          shiftLedRef.current.style.boxShadow =
            '0 0 10px var(--danger-stroke)';
        } else if (rpm >= PRE_REDLINE_RPM) {
          shiftLedRef.current.style.backgroundColor = 'var(--warn-stroke)';
          shiftLedRef.current.style.opacity = '1';
          shiftLedRef.current.style.boxShadow = '0 0 8px var(--warn-stroke)';
        } else {
          shiftLedRef.current.style.backgroundColor = 'var(--border-strong)';
          shiftLedRef.current.style.opacity = '0.45';
          shiftLedRef.current.style.boxShadow = 'none';
        }
      }

      // Left VEL bar (GPU scaleY) + digital readout
      const clampedVel = Math.max(0, Math.min(240, displayVelocity));
      if (velBarRef.current) {
        const scale = Math.max(0.02, Math.min(1, clampedVel / 220));
        velBarRef.current.style.transform = `scaleY(${scale.toFixed(3)})`;
      }
      if (velTextRef.current) {
        const nextVelText = String(Math.round(clampedVel)).padStart(3, '0');
        if (velTextRef.current.textContent !== nextVelText) {
          velTextRef.current.textContent = nextVelText;
        }
      }

      // Right 24-segment RPM bar + numeric readout
      const litSegments = Math.round(
        (Math.max(0, Math.min(MAX_RPM, rpm)) / MAX_RPM) * TOTAL_SEGMENTS
      );
      for (let i = 0; i < TOTAL_SEGMENTS; i++) {
        const rect = segmentRefs.current[i];
        if (!rect) continue;
        const targetOpacity =
          i < litSegments ? '1' : getSegmentIdleOpacity(i);
        if (rect.style.opacity !== targetOpacity) {
          rect.style.opacity = targetOpacity;
        }
      }

      if (rpmTextRef.current) {
        const rpmK = rpm < 50 ? '0.0' : (rpm / 1000).toFixed(1);
        if (rpmTextRef.current.textContent !== rpmK) {
          rpmTextRef.current.textContent = rpmK;
        }
        rpmTextRef.current.style.color =
          rpm >= REDLINE_RPM
            ? 'var(--danger-ink)'
            : rpm >= PRE_REDLINE_RPM
              ? 'var(--warn-ink)'
              : 'var(--text-primary)';
      }
    },
    []
  );

  // Coupled 6-Speed Transmission + RPM rAF loop (wakes on scroll, sleeps at idle)
  useEffect(() => {
    if (calmMode) {
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
      physicsRef.current.running = false;
      physicsRef.current.gear = 0;
      physicsRef.current.speedPxPerSec = 0;
      physicsRef.current.displayVelocity = 0;
      physicsRef.current.rpm = 0;
      physicsRef.current.blipRpm = 0;
      return;
    }

    physicsRef.current.prevScrollY = window.scrollY;
    paintCluster(0, 0, 0, performance.now());

    const tick = (now: number) => {
      const state = physicsRef.current;
      const dt = Math.min(
        0.05,
        Math.max(0.001, (now - state.lastTickAt) / 1000)
      );
      state.lastTickAt = now;

      const currentScrollY = window.scrollY;
      const deltaY = Math.abs(currentScrollY - state.prevScrollY);
      state.prevScrollY = currentScrollY;

      const instantPxPerSec = deltaY / dt;
      const alpha = 1 - Math.pow(1 - 0.18, dt * 60);
      state.speedPxPerSec += (instantPxPerSec - state.speedPxPerSec) * alpha;

      // Clean zero snap for tiny sub-pixel drift
      if (deltaY === 0 && state.speedPxPerSec < 1.5) {
        state.speedPxPerSec = 0;
      }

      const velNormalized = Math.min(1, state.speedPxPerSec / 4800);
      const targetVelocity = velNormalized * 220;
      state.displayVelocity +=
        (targetVelocity - state.displayVelocity) * Math.min(1, dt * 14);

      // Engage Gear 1 when scrolling starts from Neutral
      if (state.gear === 0 && state.speedPxPerSec > 35) {
        state.gear = 1;
        state.lastShiftAt = now;
        state.lowSpeedSince = null;
        state.neutralSince = null;
      }

      // Decay auto-blipper rev-match offset over 110ms
      if (state.blipRpm > 0) {
        const decayFactor = Math.exp(-(dt * 1000) / REV_MATCH_DECAY_MS);
        state.blipRpm *= decayFactor;
        if (state.blipRpm < 8) {
          state.blipRpm = 0;
        }
      }

      // Compute target RPM from coupled gear ratio
      let targetRpm = 0;
      if (state.gear > 0) {
        const speedScalar = Math.min(2.85, state.speedPxPerSec / 1680);
        targetRpm =
          IDLE_RPM +
          speedScalar * 3750 * GEAR_RATIOS[state.gear] +
          state.blipRpm;

        // 6th-gear Redline Rev-Limiter bounce (10,500–11,850 ± 110 RPM)
        if (state.gear === 6 && targetRpm > LIMITER_CEILING_RPM) {
          targetRpm =
            LIMITER_CEILING_RPM + Math.sin(now * 0.095) * LIMITER_BOUNCE_RPM;
        } else {
          targetRpm = Math.min(MAX_RPM, targetRpm);
        }

        // Responsive needle tracking (faster rise, slightly damped fall)
        const rpmResponse = targetRpm > state.rpm ? 18 : 11;
        state.rpm += (targetRpm - state.rpm) * Math.min(1, dt * rpmResponse);

        // Sequential Upshift (1 -> 6) with 160ms cooldown
        if (
          state.rpm >= UPSHIFT_RPM &&
          state.gear < 6 &&
          now - state.lastShiftAt >= UPSHIFT_COOLDOWN_MS
        ) {
          const prevGear = state.gear;
          const nextGear = (prevGear + 1) as GearNumber;
          const ratioDrop = GEAR_RATIOS[nextGear] / GEAR_RATIOS[prevGear];
          state.gear = nextGear;
          state.rpm = IDLE_RPM + (state.rpm - IDLE_RPM) * ratioDrop;
          state.lastShiftAt = now;
        }

        // Sequential Downshift with Auto-Blipper (6 -> 1) with 140ms cooldown
        if (
          state.rpm <= DOWNSHIFT_RPM &&
          state.gear > 1 &&
          now - state.lastShiftAt >= DOWNSHIFT_COOLDOWN_MS
        ) {
          state.gear = (state.gear - 1) as GearNumber;
          state.blipRpm = REV_MATCH_BLIP_RPM;
          state.rpm = Math.min(MAX_RPM, state.rpm + REV_MATCH_BLIP_RPM * 0.65);
          state.lastShiftAt = now;
        }

        // Return to Neutral (1 -> N) after 420ms below 20 px/s
        if (state.speedPxPerSec < 20) {
          if (state.lowSpeedSince === null) {
            state.lowSpeedSince = now;
          } else if (now - state.lowSpeedSince >= NEUTRAL_HOLD_MS) {
            state.gear = 0;
            state.blipRpm = 0;
            state.neutralSince = now;
          }
        } else {
          state.lowSpeedSince = null;
        }
      } else {
        // In Neutral: smoothly settle RPM & velocity down to 000 standby
        state.rpm *= Math.exp(-dt * 7.5);
        if (state.rpm < 15) state.rpm = 0;
        if (state.displayVelocity < 0.4) state.displayVelocity = 0;
      }

      paintCluster(state.gear, state.displayVelocity, state.rpm, now);

      const settledInNeutral =
        state.gear === 0 &&
        state.speedPxPerSec === 0 &&
        state.rpm === 0 &&
        state.displayVelocity === 0 &&
        (state.neutralSince === null ||
          now - state.neutralSince >= STANDBY_SETTLE_MS);

      if (settledInNeutral) {
        state.running = false;
        rafIdRef.current = null;
        return;
      }

      rafIdRef.current = window.requestAnimationFrame(tick);
    };

    const wakeEngine = () => {
      const state = physicsRef.current;
      if (state.running) return;
      state.running = true;
      state.lastTickAt = performance.now();
      rafIdRef.current = window.requestAnimationFrame(tick);
    };

    window.addEventListener('scroll', wakeEngine, { passive: true });
    return () => {
      window.removeEventListener('scroll', wakeEngine);
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
      physicsRef.current.running = false;
    };
  }, [calmMode, paintCluster]);

  // Passive IntersectionObserver for bottom section quick-jump dots
  useEffect(() => {
    const observedIds = ['hero', 'work', 'mind', 'craft', 'off-clock', 'telemetry'];
    const elements = observedIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const isAtBottom = (): boolean =>
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 48;

    const observer = new IntersectionObserver(
      (entries) => {
        if (isAtBottom()) {
          setActiveSectionId('off-clock');
          return;
        }

        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const id = visible[0].target.id;
          setActiveSectionId(id === 'telemetry' ? 'off-clock' : id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));

    const handleBounds = () => {
      if (isAtBottom()) {
        setActiveSectionId('off-clock');
      } else if (window.scrollY < 48) {
        setActiveSectionId('hero');
      }
    };

    window.addEventListener('scroll', handleBounds, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleBounds);
    };
  }, []);

  const handleJump = (section: SectionDot) => {
    setActiveSectionId(section.id);
    if (document.querySelector(section.href) !== null) {
      scrollTo(section.href);
    } else if (section.fallbackHref) {
      scrollTo(section.fallbackHref);
    }
  };

  return (
    <aside
      aria-label="Motorcycle TFT telemetry and section navigation"
      className="hidden xl:flex fixed right-6 top-1/2 z-30 -translate-y-1/2 flex-col items-center gap-2.5 rounded-2xl border border-hairline bg-surface/85 p-3 shadow-lg backdrop-blur-md"
    >
      {calmMode ? (
        /* Calm Mode Static Standby Badge */
        <div className="flex flex-col items-center gap-1 border-b border-hairline pb-2.5">
          <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-accent">
            CALM
          </span>
          <span className="rounded-md border border-[var(--accent-border)] bg-accent-soft px-2 py-0.5 font-mono text-[10px] font-semibold tabular-nums text-accent">
            CALM // N
          </span>
        </div>
      ) : (
        <>
          {/* Top Header: Shift-Light LED Pill + Central Gear Readout */}
          <div className="flex w-full flex-col items-center gap-1.5 border-b border-hairline pb-2">
            <span
              ref={shiftLedRef}
              aria-hidden="true"
              className="h-1.5 w-8 rounded-full transition-colors duration-75"
              style={{
                backgroundColor: 'var(--border-strong)',
                opacity: 0.45,
              }}
            />
            <div className="flex items-baseline gap-1">
              <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-muted">
                GEAR
              </span>
              <span
                ref={gearTextRef}
                className="font-mono text-lg font-semibold leading-none tabular-nums text-accent"
              >
                N
              </span>
            </div>
          </div>

          {/* Side-by-Side Dual Vertical Gauges: VEL (Left) + RPM x1k (Right) */}
          <div className="flex items-end gap-2.5 border-b border-hairline pb-2.5">
            {/* Left Track: VEL */}
            <div className="flex flex-col items-center gap-1">
              <span className="font-mono text-[7.5px] uppercase tracking-[0.14em] text-muted">
                VEL
              </span>

              <div className="relative h-[108px] w-2.5 overflow-hidden rounded-full border border-hairline bg-canvas/90 p-[1px]">
                <div
                  ref={velBarRef}
                  className="h-full w-full origin-bottom rounded-full bg-accent/85"
                  style={{ transform: 'scaleY(0.02)' }}
                />
              </div>

              <span
                ref={velTextRef}
                className="font-mono text-[9.5px] font-medium tabular-nums text-ink"
              >
                000
              </span>
            </div>

            {/* Right Track: 24-Segment Precision RPM x1k + Scale Ticks */}
            <div className="flex flex-col items-center gap-1">
              <span className="font-mono text-[7.5px] uppercase tracking-[0.1em] text-muted">
                RPM&times;1k
              </span>

              <div className="flex items-stretch gap-1">
                <svg
                  aria-hidden="true"
                  width="14"
                  height="108"
                  viewBox="0 0 14 108"
                  fill="none"
                  className="shrink-0"
                >
                  {Array.from({ length: TOTAL_SEGMENTS }).map((_, index) => {
                    // Bottom-to-top stacking: index 0 at bottom, index 23 at top
                    const y = 108 - (index + 1) * 4.5 + 0.8;
                    return (
                      <rect
                        key={index}
                        ref={(el) => {
                          segmentRefs.current[index] = el;
                        }}
                        x="1"
                        y={y}
                        width="12"
                        height="2.8"
                        rx="0.8"
                        fill={getSegmentFill(index)}
                        style={{ opacity: getSegmentIdleOpacity(index) }}
                      />
                    );
                  })}
                </svg>

                {/* Explicit RPM Scale Ticks */}
                <div
                  aria-hidden="true"
                  className="flex h-[108px] flex-col justify-between font-mono text-[7px] leading-none tabular-nums"
                >
                  <span className="font-semibold text-[var(--danger-ink)]">
                    12
                  </span>
                  <span className="text-[var(--danger-ink)]">10.5</span>
                  <span className="text-muted">8</span>
                  <span className="text-muted">4</span>
                  <span className="text-muted">0</span>
                </div>
              </div>

              <span
                ref={rpmTextRef}
                className="font-mono text-[9.5px] font-medium tabular-nums text-ink"
              >
                0.0
              </span>
            </div>
          </div>
        </>
      )}

      {/* Bottom Section Quick-Jump Dots */}
      <nav
        aria-label="Quick section jump"
        className="flex flex-col items-center gap-1.5 pt-0.5"
      >
        {SECTION_DOTS.map((section) => {
          const isActive = activeSectionId === section.id;

          return (
            <button
              key={section.id}
              type="button"
              onClick={() => handleJump(section)}
              aria-label={`Jump to ${section.label}`}
              aria-current={isActive ? 'location' : undefined}
              title={section.label}
              className="group relative flex h-4 w-4 cursor-pointer items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span
                aria-hidden="true"
                className={cn(
                  'rounded-full transition-transform duration-150',
                  isActive
                    ? 'h-2 w-2 bg-accent scale-110'
                    : 'h-1.5 w-1.5 bg-muted/45 group-hover:scale-125 group-hover:bg-ink'
                )}
              />

              {/* Hover Label Tooltip */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-7 whitespace-nowrap rounded-md border border-hairline bg-surface px-2 py-0.5 font-mono text-[10px] text-ink opacity-0 shadow-sm transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100"
              >
                {section.label}
              </span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
