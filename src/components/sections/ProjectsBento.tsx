import {
  CheckCircle2,
  HeartHandshake,
  Play,
  Shield,
  Terminal,
  Wind,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
} from 'react';
import { easeOutExpo, snappySpring, useMotionPreferences } from '../../config/motion';
import { usePreferences } from '../../context/PreferencesContext';
import { cn } from '../../lib/utils';
import { SafetyShieldSandbox } from '../sandboxes/SafetyShieldSandbox';

interface AuditStep {
  id: string;
  command: string;
  result: string;
  status: 'pass' | 'info';
}

const AUDIT_STEPS: readonly AuditStep[] = [
  {
    id: 'headers',
    command: 'scan --headers nejadihsan.me',
    result: 'CSP strict-dynamic · HSTS preload · Referrer-Policy strict',
    status: 'pass',
  },
  {
    id: 'trackers',
    command: 'audit --trackers --cookies',
    result: '0 third-party scripts · 0 ad pixels · 0 tracking cookies',
    status: 'pass',
  },
  {
    id: 'privacy',
    command: 'verify --child-safety AADC/COPPA',
    result: 'Consent-first motion · Calm defaults · Local-only state',
    status: 'pass',
  },
] as const;

function AgenticAuditorPreview() {
  const { calmMode } = usePreferences();
  const [visibleCount, setVisibleCount] = useState<number>(AUDIT_STEPS.length);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  const handleRunAudit = useCallback(() => {
    clearTimers();

    if (calmMode) {
      setVisibleCount(AUDIT_STEPS.length);
      setIsRunning(false);
      return;
    }

    setIsRunning(true);
    setVisibleCount(0);

    AUDIT_STEPS.forEach((_, index) => {
      const timerId = window.setTimeout(() => {
        setVisibleCount(index + 1);
        if (index === AUDIT_STEPS.length - 1) {
          setIsRunning(false);
        }
      }, (index + 1) * 340);
      timersRef.current.push(timerId);
    });
  }, [calmMode, clearTimers]);

  return (
    <div className="mt-5 flex flex-1 flex-col justify-between gap-3 rounded-2xl border border-hairline bg-canvas/75 p-4">
      <div className="flex items-center justify-between gap-2 border-b border-hairline pb-2.5">
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted">
          <Terminal className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          <span>agent://privacy-auditor</span>
        </span>

        <motion.button
          type="button"
          onClick={handleRunAudit}
          disabled={isRunning}
          whileTap={calmMode ? undefined : { scale: 0.96 }}
          transition={snappySpring}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-hairline bg-surface px-2.5 py-0.5 font-mono text-[10px] text-ink hover:border-hairline-strong disabled:opacity-60"
        >
          <Play className="h-2.5 w-2.5 text-accent" aria-hidden="true" />
          <span>{isRunning ? 'Scanning...' : 'Run Audit'}</span>
        </motion.button>
      </div>

      <div className="flex flex-col gap-2.5 font-mono text-[11px]">
        {AUDIT_STEPS.slice(0, visibleCount).map((step) => (
          <motion.div
            key={step.id}
            initial={calmMode ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              calmMode
                ? { duration: 0.08, ease: 'easeOut' }
                : { duration: 0.22, ease: easeOutExpo }
            }
            className="rounded-lg border border-hairline bg-surface px-3 py-2"
          >
            <div className="flex items-center justify-between gap-2 text-muted">
              <span className="truncate">$ {step.command}</span>
              <span className="inline-flex shrink-0 items-center gap-1 text-[10px] text-accent">
                <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                <span>PASS</span>
              </span>
            </div>
            <p className="mt-1 text-[11px] leading-snug text-ink/90">
              {step.result}
            </p>
          </motion.div>
        ))}

        {visibleCount === 0 && (
          <div className="py-6 text-center text-muted">
            Initializing deterministic header &amp; tracker checks...
          </div>
        )}
      </div>

      <div className="flex items-center justify-between border-t border-hairline pt-2.5 font-mono text-[10px] text-muted">
        <span>Compliance Score</span>
        <span className="text-accent">
          {visibleCount === AUDIT_STEPS.length ? '3/3 Verified' : 'Auditing...'}
        </span>
      </div>
    </div>
  );
}

function HumaneFrictionPreview() {
  const { calmMode } = usePreferences();
  const [minutes, setMinutes] = useState<number>(24);
  const [speedBumpsEnabled, setSpeedBumpsEnabled] = useState<boolean>(true);

  const frictionStage = !speedBumpsEnabled
    ? 'unbounded'
    : minutes >= 30
      ? 'pause'
      : minutes >= 18
        ? 'nudge'
        : 'flow';

  return (
    <div className="mt-5 flex flex-1 flex-col justify-between gap-3 rounded-2xl border border-hairline bg-canvas/75 p-4">
      <div className="flex items-center justify-between gap-2 border-b border-hairline pb-2.5">
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted">
          <Wind className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          <span>ux://feed-friction</span>
        </span>

        <motion.button
          type="button"
          role="switch"
          aria-checked={speedBumpsEnabled}
          onClick={() => setSpeedBumpsEnabled((prev) => !prev)}
          whileTap={calmMode ? undefined : { scale: 0.96 }}
          transition={snappySpring}
          className={cn(
            'inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px]',
            speedBumpsEnabled
              ? 'border-accent/40 bg-accent-soft text-accent'
              : 'border-hairline bg-surface text-muted hover:text-ink'
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              'h-1.5 w-1.5 rounded-full',
              speedBumpsEnabled ? 'bg-accent' : 'bg-muted/50'
            )}
          />
          <span>Speed-Bumps: {speedBumpsEnabled ? 'ON' : 'OFF'}</span>
        </motion.button>
      </div>

      {/* Interactive Session Depth Slider */}
      <div className="space-y-2">
        <div className="flex items-center justify-between font-mono text-[11px]">
          <label htmlFor="scroll-depth-slider" className="text-muted">
            Continuous Feed Session
          </label>
          <span className="font-medium text-ink">{minutes} min</span>
        </div>
        <input
          id="scroll-depth-slider"
          type="range"
          min={5}
          max={45}
          step={1}
          value={minutes}
          onChange={(event) => setMinutes(Number(event.target.value))}
          className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-surface accent-[var(--accent-safety)]"
        />
        <div className="flex justify-between font-mono text-[9px] text-muted">
          <span>5m</span>
          <span>20m (Nudge)</span>
          <span>30m+ (Mindful Pause)</span>
        </div>
      </div>

      {/* Live Intervention Card Preview */}
      <motion.div
        key={frictionStage}
        initial={calmMode ? { opacity: 0 } : { opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={
          calmMode
            ? { duration: 0.08, ease: 'easeOut' }
            : { duration: 0.2, ease: easeOutExpo }
        }
        className="rounded-xl border border-hairline bg-surface p-3"
      >
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink">
            <HeartHandshake
              className="h-3.5 w-3.5 text-accent"
              aria-hidden="true"
            />
            <span>
              {frictionStage === 'unbounded'
                ? 'Infinite Scroll Active (No Guardrail)'
                : frictionStage === 'pause'
                  ? 'Mindful Speed-Bump Triggered'
                  : frictionStage === 'nudge'
                    ? 'Gentle Time Check-In'
                    : 'Intentional Reading Flow'}
            </span>
          </span>
          <span className="font-mono text-[10px] text-muted">
            {frictionStage === 'pause'
              ? 'Soft Lock'
              : frictionStage === 'nudge'
                ? 'Subtle Cue'
                : frictionStage === 'unbounded'
                  ? 'High Fatigue'
                  : 'Clear'}
          </span>
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-muted">
          {frictionStage === 'unbounded'
            ? 'Auto-loading next items continuously. No natural stopping cues to help the user step away.'
            : frictionStage === 'pause'
              ? 'You have scrolled for 30+ minutes. Take a quick eye break or close out—your saved items will stay right here.'
              : frictionStage === 'nudge'
                ? 'Natural chapter break inserted between feed cards, gently slowing scroll momentum without shaming.'
                : 'Early in session—zero interruptions so the interface stays quiet and respectful.'}
        </p>
      </motion.div>
    </div>
  );
}

export function ProjectsBento() {
  const { fadeInUp, calmMode } = useMotionPreferences();
  const gridRef = useRef<HTMLDivElement | null>(null);
  const [hasFinePointer, setHasFinePointer] = useState<boolean>(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setHasFinePointer(mediaQuery.matches);
    update();
    mediaQuery.addEventListener('change', update);
    return () => mediaQuery.removeEventListener('change', update);
  }, []);

  const isBorderGlowActive = !calmMode && hasFinePointer;

  const handleGridMouseMove = useCallback(
    (event: MouseEvent<HTMLDivElement>) => {
      if (!isBorderGlowActive || !gridRef.current) return;
      const cards = gridRef.current.querySelectorAll<HTMLElement>(
        '[data-bento-card="true"]'
      );

      cards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mouse-x', `${event.clientX - rect.left}px`);
        card.style.setProperty('--mouse-y', `${event.clientY - rect.top}px`);
      });
    },
    [isBorderGlowActive]
  );

  const handleGridMouseLeave = useCallback(() => {
    if (!gridRef.current) return;
    const cards = gridRef.current.querySelectorAll<HTMLElement>(
      '[data-bento-card="true"]'
    );

    cards.forEach((card) => {
      card.style.setProperty('--mouse-x', '-999px');
      card.style.setProperty('--mouse-y', '-999px');
    });
  }, []);

  const borderGlowStyle = {
    background:
      'radial-gradient(320px circle at var(--mouse-x, -999px) var(--mouse-y, -999px), rgba(16, 185, 129, 0.45), transparent 65%)',
    maskImage:
      'linear-gradient(#000, #000) content-box, linear-gradient(#000, #000)',
    maskComposite: 'exclude',
    WebkitMaskComposite: 'xor',
  } as const;

  return (
    <section
      id="work"
      className="mx-auto w-full max-w-5xl px-6 py-16 sm:py-24"
    >
      <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-accent">
            02 / Interactive Sandboxes
          </p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Hands-On Engineering Demos
          </h2>
        </div>
        <p className="max-w-sm text-xs leading-relaxed text-muted">
          Zero-backend, interactive prototypes you can test directly in the
          browser—built for safety, autonomy, and verifiable craft.
        </p>
      </div>

      <div
        ref={gridRef}
        onMouseMove={handleGridMouseMove}
        onMouseLeave={handleGridMouseLeave}
        className="group/bento grid grid-cols-1 gap-4 md:grid-cols-2"
      >
        {/* Flagship Card 1 (2-column span): SafePulse Live Mini-Sandbox */}
        <motion.article
          data-bento-card="true"
          initial={calmMode ? false : fadeInUp.initial}
          whileInView={fadeInUp.animate}
          viewport={{ once: true, amount: 0.15 }}
          transition={fadeInUp.transition}
          className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-hairline bg-surface p-6 md:col-span-2"
        >
          {isBorderGlowActive && (
            <div
              aria-hidden="true"
              style={borderGlowStyle}
              className="pointer-events-none absolute inset-0 z-10 rounded-2xl p-px opacity-0 transition-opacity duration-200 group-hover/bento:opacity-100"
            />
          )}

          <div className="relative z-0">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-accent">
                <Shield className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Flagship Interactive Sandbox • Cyber Child Safety</span>
              </span>
              <span className="rounded-full border border-hairline bg-canvas px-2.5 py-0.5 font-mono text-[10px] text-muted">
                Live Client-Side Engine
              </span>
            </div>

            <h3 className="mt-3 text-xl font-semibold tracking-tight text-ink">
              SafePulse — Client-Side Cyber Safety &amp; Coercion Shield
            </h3>
            <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-muted">
              A deterministic, on-device heuristic layer that flags secrecy
              requests, platform-isolation tactics, urgency coercion, and
              doxxing pressure—surfacing calm, age-appropriate interventions
              without sending messages to any server.
            </p>

            <SafetyShieldSandbox />
          </div>

          <ul
            className="relative z-0 mt-5 flex flex-wrap gap-1.5"
            aria-label="Technologies"
          >
            {[
              'TypeScript Heuristics',
              'Zero-Backend Privacy',
              'Humane Intervention UX',
              'WCAG AA Dual-Theme',
            ].map((tag) => (
              <li
                key={tag}
                className="rounded-md border border-hairline bg-canvas px-2 py-0.5 font-mono text-[11px] text-muted"
              >
                {tag}
              </li>
            ))}
          </ul>
        </motion.article>

        {/* Card 2: Agentic Repo & Privacy Auditor */}
        <motion.article
          data-bento-card="true"
          initial={calmMode ? false : fadeInUp.initial}
          whileInView={fadeInUp.animate}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            ...fadeInUp.transition,
            delay: calmMode ? 0 : 0.05,
          }}
          className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-hairline bg-surface p-6"
        >
          {isBorderGlowActive && (
            <div
              aria-hidden="true"
              style={borderGlowStyle}
              className="pointer-events-none absolute inset-0 z-10 rounded-2xl p-px opacity-0 transition-opacity duration-200 group-hover/bento:opacity-100"
            />
          )}

          <div className="relative z-0 flex flex-1 flex-col">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
                Agentic AI &amp; Security
              </span>
              <span className="rounded-full border border-hairline bg-canvas px-2.5 py-0.5 font-mono text-[10px] text-muted">
                Interactive Trace
              </span>
            </div>

            <h3 className="mt-3 text-lg font-medium tracking-tight text-ink">
              Agentic Repo &amp; Privacy Auditor
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">
              Deterministic tool-use workflow that inspects security headers,
              third-party tracker scripts, and child-privacy compliance defaults.
            </p>

            <AgenticAuditorPreview />
          </div>

          <ul
            className="relative z-0 mt-5 flex flex-wrap gap-1.5"
            aria-label="Technologies"
          >
            {['Agentic Pipelines', 'CSP / Headers', 'AADC Compliance'].map(
              (tag) => (
                <li
                  key={tag}
                  className="rounded-md border border-hairline bg-canvas px-2 py-0.5 font-mono text-[11px] text-muted"
                >
                  {tag}
                </li>
              )
            )}
          </ul>
        </motion.article>

        {/* Card 3: Humane Feed Friction Layer */}
        <motion.article
          data-bento-card="true"
          initial={calmMode ? false : fadeInUp.initial}
          whileInView={fadeInUp.animate}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            ...fadeInUp.transition,
            delay: calmMode ? 0 : 0.1,
          }}
          className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-hairline bg-surface p-6"
        >
          {isBorderGlowActive && (
            <div
              aria-hidden="true"
              style={borderGlowStyle}
              className="pointer-events-none absolute inset-0 z-10 rounded-2xl p-px opacity-0 transition-opacity duration-200 group-hover/bento:opacity-100"
            />
          )}

          <div className="relative z-0 flex flex-1 flex-col">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
                Cyber Mental Health
              </span>
              <span className="rounded-full border border-hairline bg-canvas px-2.5 py-0.5 font-mono text-[10px] text-muted">
                Live Controls
              </span>
            </div>

            <h3 className="mt-3 text-lg font-medium tracking-tight text-ink">
              Humane Feed Friction Layer
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">
              Consent-first scroll speed-bumps that introduce calm stopping cues
              before doomscrolling sets in—without punitive lockouts.
            </p>

            <HumaneFrictionPreview />
          </div>

          <ul
            className="relative z-0 mt-5 flex flex-wrap gap-1.5"
            aria-label="Technologies"
          >
            {['Attention Architecture', 'Calm UX', 'Zero Dark Patterns'].map(
              (tag) => (
                <li
                  key={tag}
                  className="rounded-md border border-hairline bg-canvas px-2 py-0.5 font-mono text-[11px] text-muted"
                >
                  {tag}
                </li>
              )
            )}
          </ul>
        </motion.article>
      </div>
    </section>
  );
}
