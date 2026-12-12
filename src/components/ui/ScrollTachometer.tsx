import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { usePreferences } from '../../context/PreferencesContext';
import { cn } from '../../lib/utils';
import { useSmoothScroll } from '../providers/SmoothScrollProvider';

interface GearSection {
  gear: 'N' | '1' | '2' | '3' | '4';
  id: string;
  label: string;
  href: string;
  fallbackHref?: string;
}

const GEAR_SECTIONS: readonly GearSection[] = [
  { gear: 'N', id: 'hero', label: 'Overview', href: '#hero' },
  { gear: '1', id: 'mind', label: 'Mind & Logic', href: '#mind' },
  { gear: '2', id: 'work', label: 'Shipped Systems', href: '#work' },
  { gear: '3', id: 'craft', label: 'Craft', href: '#craft' },
  {
    gear: '4',
    id: 'off-clock',
    label: 'Off-Clock',
    href: '#off-clock',
    fallbackHref: '#telemetry',
  },
] as const;

const TACH_SPRING = {
  stiffness: 220,
  damping: 28,
  mass: 0.7,
} as const;

const BAR_SEGMENTS = 14;
const ARC_PATH_LENGTH = 108;

export function ScrollTachometer() {
  const { calmMode } = usePreferences();
  const { scrollTo } = useSmoothScroll();
  const [activeGear, setActiveGear] = useState<GearSection['gear']>('N');
  const rpmReadoutRef = useRef<HTMLSpanElement | null>(null);

  const { scrollY } = useScroll();
  const rawVelocity = useVelocity(scrollY);
  const absVelocity = useTransform(rawVelocity, (latest) =>
    Math.min(3200, Math.abs(latest))
  );
  const smoothVelocity = useSpring(absVelocity, TACH_SPRING);

  const barScaleY = useTransform(smoothVelocity, [0, 3200], [0.06, 1]);
  const arcDashOffset = useTransform(
    smoothVelocity,
    [0, 3200],
    [ARC_PATH_LENGTH, 0]
  );

  // Update numeric LCD velocity readout via DOM ref (0 React re-renders per frame)
  useMotionValueEvent(smoothVelocity, 'change', (latest) => {
    if (calmMode || !rpmReadoutRef.current) return;
    const normalized = Math.min(99, Math.round((latest / 3200) * 99));
    rpmReadoutRef.current.textContent = String(normalized).padStart(2, '0');
  });

  useEffect(() => {
    if (calmMode && rpmReadoutRef.current) {
      rpmReadoutRef.current.textContent = '00';
    }
  }, [calmMode]);

  // Track active gear / section
  useEffect(() => {
    const observedIds = ['hero', 'mind', 'work', 'craft', 'off-clock', 'telemetry'];
    const elements = observedIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const mapIdToGear = (id: string): GearSection['gear'] | null => {
      if (id === 'hero') return 'N';
      if (id === 'mind') return '1';
      if (id === 'work') return '2';
      if (id === 'craft') return '3';
      if (id === 'off-clock' || id === 'telemetry') return '4';
      return null;
    };

    const isAtPageBottom = (): boolean =>
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 48;

    const observer = new IntersectionObserver(
      (entries) => {
        if (isAtPageBottom()) {
          setActiveGear('4');
          return;
        }

        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const nextGear = mapIdToGear(visible[0].target.id);
          if (nextGear) {
            setActiveGear(nextGear);
          }
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));

    const handleScrollBounds = () => {
      if (isAtPageBottom()) {
        setActiveGear('4');
      } else if (window.scrollY < 48) {
        setActiveGear('N');
      }
    };

    window.addEventListener('scroll', handleScrollBounds, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollBounds);
    };
  }, []);

  const handleJump = (section: GearSection) => {
    setActiveGear(section.gear);
    const targetExists = document.querySelector(section.href) !== null;
    if (targetExists) {
      scrollTo(section.href);
    } else if (section.fallbackHref) {
      scrollTo(section.fallbackHref);
    }
  };

  return (
    <aside
      aria-label="Section and scroll telemetry"
      className="hidden xl:flex fixed right-6 top-1/2 z-30 -translate-y-1/2 flex-col items-center gap-3 rounded-2xl border border-hairline bg-[var(--glass-bg)] px-2.5 py-3 shadow-[0_12px_36px_rgba(0,0,0,0.18)] backdrop-blur-md"
    >
      {/* LCD Cluster Header + Live Velocity Tachometer (hidden in Calm Mode) */}
      {!calmMode && (
        <div className="flex flex-col items-center gap-1.5 border-b border-hairline pb-2.5">
          <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-muted">
            VEL
          </span>

          {/* Compact Segmented LCD Arc + Vertical Bar */}
          <div className="relative flex items-center justify-center gap-1.5">
            <svg
              aria-hidden="true"
              width="28"
              height="64"
              viewBox="0 0 28 64"
              fill="none"
              className="overflow-visible"
            >
              {/* Static segmented LCD track */}
              {Array.from({ length: BAR_SEGMENTS }).map((_, index) => {
                const y = 60 - index * 4.3;
                return (
                  <rect
                    key={index}
                    x="14"
                    y={y}
                    width="9"
                    height="2.4"
                    rx="0.8"
                    fill="var(--border-strong)"
                    fillOpacity="0.45"
                  />
                );
              })}

              {/* Sweeping SVG arc gauge */}
              <path
                d="M 10 61 C 2 45, 2 19, 10 3"
                stroke="var(--border-subtle)"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <motion.path
                d="M 10 61 C 2 45, 2 19, 10 3"
                stroke="var(--accent-safety)"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeDasharray={ARC_PATH_LENGTH}
                style={{ strokeDashoffset: arcDashOffset }}
              />
            </svg>

            {/* GPU-composited scaleY bar overlay aligned to right segments */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-[5px] bottom-[2px] h-[59px] w-[9px] overflow-hidden rounded-[2px]"
            >
              <motion.div
                style={{ scaleY: barScaleY }}
                className="h-full w-full origin-bottom bg-accent/85"
              />
            </div>
          </div>

          <span
            ref={rpmReadoutRef}
            className="font-mono text-[10px] font-medium tabular-nums tracking-tight text-ink"
          >
            00
          </span>
        </div>
      )}

      {/* Sequential Gear / Section Selector */}
      <nav
        aria-label="Sequential section jump"
        className="flex flex-col items-center gap-1"
      >
        <span className="mb-0.5 font-mono text-[8px] uppercase tracking-[0.18em] text-muted">
          GEAR
        </span>

        {GEAR_SECTIONS.map((section) => {
          const isActive = activeGear === section.gear;

          return (
            <button
              key={section.gear}
              type="button"
              onClick={() => handleJump(section)}
              aria-label={`Gear ${section.gear}: Jump to ${section.label}`}
              aria-current={isActive ? 'location' : undefined}
              title={`${section.gear} · ${section.label}`}
              className={cn(
                'group relative flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border font-mono text-[11px] tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
                isActive
                  ? 'border-[var(--accent-border)] bg-accent-soft font-semibold text-accent'
                  : 'border-transparent bg-transparent text-muted hover:border-hairline hover:bg-surface-hover hover:text-ink'
              )}
            >
              <span>{section.gear}</span>

              {/* Hover label pill */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-9 whitespace-nowrap rounded-md border border-hairline bg-surface px-2 py-1 font-mono text-[10px] font-normal text-ink opacity-0 shadow-sm transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100"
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
