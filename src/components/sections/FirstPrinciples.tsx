import {
  Activity,
  Brain,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import {
  easeOutExpo,
  snappySpring,
  useMotionPreferences,
} from '../../config/motion';
import { usePreferences } from '../../context/PreferencesContext';
import { cn } from '../../lib/utils';

/* -------------------------------------------------------------------------- */
/* Left Card: Compulsive Loop vs. Intentional Friction SVG Circuit            */
/* -------------------------------------------------------------------------- */

const LOOP_POINTS: readonly { x: number; y: number }[] = [
  { x: 84, y: 42 }, // Top-left: Cue
  { x: 296, y: 42 }, // Top-right: Infinite Action
  { x: 296, y: 158 }, // Bottom-right: Variable Reward Spike
  { x: 84, y: 158 }, // Bottom-left: Craving
] as const;

function sampleRectLoop(t: number): { x: number; y: number } {
  const normalized = ((t % 1) + 1) % 1;
  const scaled = normalized * 4;
  const seg = Math.floor(scaled);
  const local = scaled - seg;
  const from = LOOP_POINTS[seg];
  const to = LOOP_POINTS[(seg + 1) % 4];
  return {
    x: from.x + (to.x - from.x) * local,
    y: from.y + (to.y - from.y) * local,
  };
}

function buildWaveformPath(
  phase: number,
  rewardMultiplier: number,
  frictionActive: boolean
): string {
  const width = 260;
  const midY = 22;
  const points: string[] = [];

  for (let x = 0; x <= width; x += 4) {
    const ratio = x / width;
    let y: number;

    if (frictionActive) {
      // Calm 60 BPM steady resting sine wave
      y = midY + Math.sin(ratio * Math.PI * 4 - phase * 2.1) * 5.5;
    } else {
      // Erratic variable-reward spikes proportional to multiplier (1x–5x)
      const amp = 4 + rewardMultiplier * 2.6;
      const primary = Math.sin(
        ratio * Math.PI * (6 + rewardMultiplier * 2) -
          phase * (4 + rewardMultiplier * 1.4)
      );
      const harmonic = Math.sin(ratio * Math.PI * 19 + phase * 7.3) * 0.45;
      const spike = Math.pow(Math.abs(primary), 2.4) * Math.sign(primary);
      y = midY + (spike + harmonic) * amp;
    }

    const clampedY = Math.max(4, Math.min(40, y));
    points.push(`${x === 0 ? 'M' : 'L'} ${x} ${clampedY.toFixed(1)}`);
  }

  return points.join(' ');
}

function CompulsiveLoopCard() {
  const { calmMode } = usePreferences();
  const [rewardMultiplier, setRewardMultiplier] = useState<number>(3);
  const [frictionActive, setFrictionActive] = useState<boolean>(false);

  const pulseDotRef = useRef<SVGCircleElement | null>(null);
  const pulseHaloRef = useRef<SVGCircleElement | null>(null);
  const wavePathRef = useRef<SVGPathElement | null>(null);
  const bpmRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const staticWave = buildWaveformPath(0.6, rewardMultiplier, frictionActive);
    if (wavePathRef.current) {
      wavePathRef.current.setAttribute('d', staticWave);
    }
    if (bpmRef.current) {
      bpmRef.current.textContent = frictionActive
        ? '60 BPM'
        : `${Math.round(78 + rewardMultiplier * 14)} BPM`;
    }

    if (calmMode) {
      const restPos = frictionActive ? { x: 190, y: 42 } : { x: 296, y: 100 };
      if (pulseDotRef.current) {
        pulseDotRef.current.setAttribute('cx', String(restPos.x));
        pulseDotRef.current.setAttribute('cy', String(restPos.y));
      }
      if (pulseHaloRef.current) {
        pulseHaloRef.current.setAttribute('cx', String(restPos.x));
        pulseHaloRef.current.setAttribute('cy', String(restPos.y));
      }
      return;
    }

    let rafId = 0;
    let progress = 0;
    let phase = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (frictionActive) {
        progress = (progress + dt * 0.16) % 1;
        phase += dt * 1.4;
      } else {
        const jitter =
          0.75 + Math.abs(Math.sin(now * 0.008 * rewardMultiplier)) * 0.9;
        const speed = (0.28 + rewardMultiplier * 0.13) * jitter;
        progress = (progress + dt * speed) % 1;
        phase += dt * (1.8 + rewardMultiplier * 0.55);
      }

      const pos = sampleRectLoop(progress);
      if (pulseDotRef.current) {
        pulseDotRef.current.setAttribute('cx', pos.x.toFixed(1));
        pulseDotRef.current.setAttribute('cy', pos.y.toFixed(1));
      }
      if (pulseHaloRef.current) {
        pulseHaloRef.current.setAttribute('cx', pos.x.toFixed(1));
        pulseHaloRef.current.setAttribute('cy', pos.y.toFixed(1));
      }
      if (wavePathRef.current) {
        wavePathRef.current.setAttribute(
          'd',
          buildWaveformPath(phase, rewardMultiplier, frictionActive)
        );
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [calmMode, frictionActive, rewardMultiplier]);

  return (
    <div className="flex flex-col justify-between gap-4 rounded-2xl border border-hairline bg-surface p-5 sm:p-6">
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-accent">
            <Brain className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Addiction Psychology &bull; Interactive Circuit</span>
          </span>
          <span
            className={cn(
              'rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium tabular-nums',
              frictionActive
                ? 'border-[var(--accent-border)] bg-accent-soft text-accent'
                : 'border-[var(--warn-border)] bg-[var(--warn-soft)] text-[var(--warn-ink)]'
            )}
          >
            {frictionActive
              ? 'Damped · 60 BPM'
              : `Unfiltered · ${rewardMultiplier}x Spike`}
          </span>
        </div>

        <h3 className="text-lg font-semibold tracking-tight text-ink">
          The Compulsive Loop vs. Intentional Friction
        </h3>
        <p className="text-xs leading-relaxed text-muted">
          Variable-ratio feeds hijack dopamine prediction error. Injecting a
          deterministic gate—like Select Tube&apos;s 2h cooling lock or
          Qalbanion&apos;s 0-streak boundary—restores human resting cadence.
        </p>
      </div>

      {/* Interactive SVG Circuit */}
      <div className="rounded-xl border border-hairline bg-canvas/85 p-3">
        <svg
          viewBox="0 0 380 200"
          role="img"
          aria-label="Interactive compulsive habit loop circuit with optional intentional friction gate"
          className="h-44 w-full select-none"
        >
          {/* Circuit Track */}
          <rect
            x="84"
            y="42"
            width="212"
            height="116"
            rx="16"
            fill="none"
            stroke={
              frictionActive ? 'var(--accent-safety)' : 'var(--border-strong)'
            }
            strokeWidth="1.5"
            strokeDasharray={frictionActive ? undefined : '5 4'}
            strokeOpacity={frictionActive ? 0.55 : 0.85}
          />

          {/* Directional chevrons */}
          <path
            d="M 186 38 L 193 42 L 186 46"
            fill="none"
            stroke="var(--text-muted)"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 292 96 L 296 103 L 300 96"
            fill="none"
            stroke="var(--text-muted)"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 194 154 L 187 158 L 194 162"
            fill="none"
            stroke="var(--text-muted)"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 80 104 L 84 97 L 88 104"
            fill="none"
            stroke="var(--text-muted)"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Travelling Signal Pulse */}
          <circle
            ref={pulseHaloRef}
            cx="84"
            cy="42"
            r={frictionActive ? 7 : 9}
            fill={frictionActive ? 'var(--accent-safety)' : 'var(--warn-stroke)'}
            fillOpacity={frictionActive ? 0.2 : 0.25}
          />
          <circle
            ref={pulseDotRef}
            cx="84"
            cy="42"
            r="3.8"
            fill={frictionActive ? 'var(--accent-safety)' : 'var(--warn-stroke)'}
          />

          {/* Intentional Friction Gate Overlay */}
          <motion.g
            initial={false}
            animate={{
              opacity: frictionActive ? 1 : 0,
              scale: frictionActive ? 1 : 0.92,
            }}
            transition={
              calmMode
                ? { duration: 0.08, ease: 'easeOut' }
                : { duration: 0.22, ease: easeOutExpo }
            }
            style={{ transformOrigin: '190px 100px' }}
          >
            <rect
              x="104"
              y="77"
              width="172"
              height="46"
              rx="10"
              fill="var(--bg-surface)"
              stroke="var(--accent-safety)"
              strokeWidth="1.5"
            />
            <text
              x="190"
              y="97"
              textAnchor="middle"
              className="fill-accent font-mono text-[9.5px] font-semibold"
            >
              2h Cooling Lock / 0-Streak Gate
            </text>
            <text
              x="190"
              y="112"
              textAnchor="middle"
              className="fill-muted font-mono text-[8.5px]"
            >
              Impulse damped &middot; Human agency restored
            </text>
          </motion.g>

          {/* 4 Circuit Nodes (opaque base prevents dashed track from bleeding through) */}
          <g>
            <rect
              x="18"
              y="26"
              width="110"
              height="30"
              rx="15"
              fill="var(--bg-surface)"
              stroke="var(--border-strong)"
            />
            <text
              x="73"
              y="45"
              textAnchor="middle"
              className="fill-ink font-mono text-[10px]"
            >
              01 &middot; Cue
            </text>
          </g>

          <g>
            <rect
              x="236"
              y="26"
              width="126"
              height="30"
              rx="15"
              fill="var(--bg-surface)"
              stroke="var(--border-strong)"
            />
            <text
              x="299"
              y="45"
              textAnchor="middle"
              className="fill-ink font-mono text-[10px]"
            >
              02 &middot; Infinite Action
            </text>
          </g>

          <g>
            <rect
              x="212"
              y="144"
              width="150"
              height="30"
              rx="15"
              fill="var(--bg-surface)"
            />
            <rect
              x="212"
              y="144"
              width="150"
              height="30"
              rx="15"
              fill={frictionActive ? 'var(--bg-surface)' : 'var(--warn-soft)'}
              stroke={
                frictionActive ? 'var(--border-strong)' : 'var(--warn-stroke)'
              }
              strokeWidth="1.2"
            />
            <text
              x="287"
              y="163"
              textAnchor="middle"
              fill={frictionActive ? 'var(--text-primary)' : 'var(--warn-ink)'}
              className={cn(
                'font-mono text-[10px]',
                !frictionActive && 'font-medium'
              )}
            >
              03 &middot; Variable Reward
            </text>
          </g>

          <g>
            <rect
              x="18"
              y="144"
              width="116"
              height="30"
              rx="15"
              fill="var(--bg-surface)"
              stroke="var(--border-strong)"
            />
            <text
              x="76"
              y="163"
              textAnchor="middle"
              className="fill-ink font-mono text-[10px]"
            >
              04 &middot; Craving
            </text>
          </g>
        </svg>

        {/* Live Prediction-Error Waveform Strip */}
        <div className="mt-2 flex items-center justify-between gap-3 border-t border-hairline pt-2.5">
          <div className="flex items-center gap-1.5 font-mono text-[10px] tabular-nums text-muted">
            <Activity
              className={cn(
                'h-3.5 w-3.5',
                frictionActive ? 'text-accent' : 'text-[var(--warn-ink)]'
              )}
              aria-hidden="true"
            />
            <span ref={bpmRef} className="text-ink font-medium">
              {frictionActive
                ? '60 BPM'
                : `${Math.round(78 + rewardMultiplier * 14)} BPM`}
            </span>
          </div>

          <svg
            aria-hidden="true"
            viewBox="0 0 260 44"
            className="h-8 flex-1"
            fill="none"
          >
            <path
              ref={wavePathRef}
              d={buildWaveformPath(0.6, rewardMultiplier, frictionActive)}
              stroke={
                frictionActive ? 'var(--accent-safety)' : 'var(--warn-stroke)'
              }
              strokeWidth="1.7"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>

      {/* Controls: Variable Reward Slider + Inject Intentional Friction Toggle */}
      <div className="flex flex-col gap-3 border-t border-hairline pt-3.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 flex-col gap-1.5">
          <div className="flex items-center justify-between font-mono text-[11px] tabular-nums">
            <label htmlFor="variable-reward-slider" className="text-muted">
              Variable Reward
            </label>
            <span className="font-medium text-ink">{rewardMultiplier}x</span>
          </div>
          <input
            id="variable-reward-slider"
            type="range"
            min={1}
            max={5}
            step={1}
            value={rewardMultiplier}
            disabled={frictionActive}
            onChange={(event) => setRewardMultiplier(Number(event.target.value))}
            className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-canvas accent-[var(--accent-safety)] disabled:cursor-not-allowed disabled:opacity-45"
          />
        </div>

        <motion.button
          type="button"
          onClick={() => setFrictionActive((prev) => !prev)}
          aria-pressed={frictionActive}
          whileTap={calmMode ? undefined : { scale: 0.97 }}
          transition={snappySpring}
          className={cn(
            'inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full border px-3.5 py-2 font-mono text-[11px] font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
            frictionActive
              ? 'border-[var(--accent-border)] bg-accent-soft text-accent'
              : 'border-hairline-strong bg-ink text-canvas hover:opacity-92'
          )}
        >
          {frictionActive ? (
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <Zap className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          <span>
            {frictionActive
              ? 'Intentional Friction Active'
              : 'Inject Intentional Friction'}
          </span>
        </motion.button>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Right Card: Interactive Deductive Logic Proof (P1 ^ P2 => Therefore)       */
/* -------------------------------------------------------------------------- */

type PremiseId = 'p1' | 'p2' | 'conclusion';

interface PremiseItem {
  id: PremiseId;
  symbol: string;
  label: string;
  statement: string;
  linkedSystems: readonly string[];
}

const PREMISES: readonly PremiseItem[] = [
  {
    id: 'p1',
    symbol: 'P₁',
    label: 'Premise 01',
    statement: 'Attention is the raw material of a meaningful human life.',
    linkedSystems: ['Select Tube', 'Qalbanion'],
  },
  {
    id: 'p2',
    symbol: 'P₂',
    label: 'Premise 02',
    statement:
      'Software either extracts attention for profit or protects it for human agency.',
    linkedSystems: ['Select Tube', 'PillRem', 'Ihsanify'],
  },
  {
    id: 'conclusion',
    symbol: '∴',
    label: 'Deductive Conclusion',
    statement:
      'Therefore, every system I engineer must leave the user calmer, freer, and more capable than before they opened it.',
    linkedSystems: ['Select Tube', 'Qalbanion', 'PillRem', 'Ihsanify'],
  },
] as const;

const PROOF_SYSTEMS = ['Select Tube', 'Qalbanion', 'PillRem', 'Ihsanify'] as const;

function DeductiveLogicCard() {
  const { calmMode } = usePreferences();
  const [activePremiseId, setActivePremiseId] =
    useState<PremiseId>('conclusion');

  const activePremise =
    PREMISES.find((item) => item.id === activePremiseId) ?? PREMISES[2];

  const isP1Lit = activePremiseId === 'p1' || activePremiseId === 'conclusion';
  const isP2Lit = activePremiseId === 'p2' || activePremiseId === 'conclusion';
  const isConclusionLit = activePremiseId === 'conclusion';

  return (
    <div className="flex flex-col justify-between gap-4 rounded-2xl border border-hairline bg-surface p-5 sm:p-6">
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-accent">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Formal Syllogism &bull; P₁ &and; P₂ &#x27F9; &there4;</span>
          </span>
          <span className="font-mono text-[10px] text-muted">
            Click or hover a step
          </span>
        </div>

        <h3 className="text-lg font-semibold tracking-tight text-ink">
          Engineering Ethics as Deductive Proof
        </h3>
        <p className="text-xs leading-relaxed text-muted">
          Humane software isn&apos;t an aesthetic preference—it follows from two
          first-principles premises about human attention and software defaults.
        </p>
      </div>

      {/* Interactive Syllogism + SVG Deductive Rail */}
      <div className="relative flex gap-3">
        {/* Left SVG Deductive Connector Rail */}
        <svg
          aria-hidden="true"
          viewBox="0 0 24 220"
          className="hidden w-6 shrink-0 sm:block"
          fill="none"
        >
          {/* P1 -> P2 line */}
          <line
            x1="12"
            y1="30"
            x2="12"
            y2="110"
            stroke={isP1Lit ? 'var(--accent-safety)' : 'var(--border-strong)'}
            strokeWidth={isP1Lit ? 1.8 : 1.2}
          />
          {/* P2 -> Conclusion line */}
          <line
            x1="12"
            y1="110"
            x2="12"
            y2="188"
            stroke={
              isP2Lit || isConclusionLit
                ? 'var(--accent-safety)'
                : 'var(--border-strong)'
            }
            strokeWidth={isP2Lit || isConclusionLit ? 1.8 : 1.2}
          />

          {/* Nodes */}
          <circle
            cx="12"
            cy="30"
            r="5"
            fill={isP1Lit ? 'var(--accent-safety-soft)' : 'var(--bg-canvas)'}
            stroke={isP1Lit ? 'var(--accent-safety)' : 'var(--border-strong)'}
            strokeWidth="1.5"
          />
          <circle
            cx="12"
            cy="110"
            r="5"
            fill={isP2Lit ? 'var(--accent-safety-soft)' : 'var(--bg-canvas)'}
            stroke={isP2Lit ? 'var(--accent-safety)' : 'var(--border-strong)'}
            strokeWidth="1.5"
          />
          <circle
            cx="12"
            cy="188"
            r="6"
            fill={
              isConclusionLit
                ? 'var(--accent-safety-soft)'
                : 'var(--bg-canvas)'
            }
            stroke={
              isConclusionLit
                ? 'var(--accent-safety)'
                : 'var(--border-strong)'
            }
            strokeWidth="1.6"
          />
        </svg>

        {/* 3 Interactive Premise Rows */}
        <div className="flex flex-1 flex-col gap-2.5">
          {PREMISES.map((item) => {
            const isSelected = item.id === activePremiseId;
            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setActivePremiseId(item.id)}
                onMouseEnter={() => {
                  if (!calmMode) setActivePremiseId(item.id);
                }}
                aria-pressed={isSelected}
                whileTap={calmMode ? undefined : { scale: 0.99 }}
                transition={snappySpring}
                className={cn(
                  'w-full cursor-pointer rounded-xl border p-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
                  isSelected
                    ? 'border-[var(--accent-border)] bg-accent-soft'
                    : 'border-hairline bg-canvas/80 hover:border-hairline-strong'
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={cn(
                      'font-mono text-xs font-semibold',
                      isSelected ? 'text-accent' : 'text-ink'
                    )}
                  >
                    {item.symbol}
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-wider text-muted">
                    {item.label}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-ink/95 sm:text-[13px]">
                  {item.statement}
                </p>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Illuminated Proof Badges */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-hairline pt-3.5">
        <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
          Shipped Proof
        </span>
        <div className="flex flex-wrap gap-1.5">
          {PROOF_SYSTEMS.map((systemName) => {
            const isHighlighted =
              activePremise.linkedSystems.includes(systemName);
            return (
              <span
                key={systemName}
                className={cn(
                  'inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[10px] transition-colors',
                  isHighlighted
                    ? 'border-[var(--accent-border)] bg-accent-soft text-accent font-medium'
                    : 'border-hairline bg-canvas text-muted opacity-60'
                )}
              >
                <CheckCircle2 className="h-2.5 w-2.5" aria-hidden="true" />
                <span>{systemName}</span>
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function FirstPrinciples() {
  const { fadeInUp, calmMode } = useMotionPreferences();

  return (
    <section
      id="mind"
      className="mx-auto w-full max-w-5xl px-6 py-14 sm:py-20"
    >
      <motion.div
        initial={calmMode ? false : fadeInUp.initial}
        whileInView={fadeInUp.animate}
        viewport={{ once: true, amount: 0.15 }}
        transition={fadeInUp.transition}
        className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between"
      >
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-accent">
            01 / First Principles: Mind &amp; Logic
          </p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Why Humane Defaults Matter
          </h2>
        </div>
        <p className="max-w-sm text-xs leading-relaxed text-muted">
          Before writing UI or backend code, every system starts from human
          attention psychology and formal deductive invariants.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <motion.div
          initial={calmMode ? false : fadeInUp.initial}
          whileInView={fadeInUp.animate}
          viewport={{ once: true, amount: 0.15 }}
          transition={fadeInUp.transition}
        >
          <CompulsiveLoopCard />
        </motion.div>

        <motion.div
          initial={calmMode ? false : fadeInUp.initial}
          whileInView={fadeInUp.animate}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            ...fadeInUp.transition,
            delay: calmMode ? 0 : 0.06,
          }}
        >
          <DeductiveLogicCard />
        </motion.div>
      </div>
    </section>
  );
}
