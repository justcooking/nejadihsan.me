import {
  ArrowRight,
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
import {
  easeOutExpo,
  gentleSpring,
  snappySpring,
  useMotionPreferences,
} from '../../config/motion';
import { usePreferences } from '../../context/PreferencesContext';
import { cn } from '../../lib/utils';
import { SafetyShieldSandbox } from '../sandboxes/SafetyShieldSandbox';
import {
  ProjectCaseStudyModal,
  type ProjectCaseStudy,
} from '../ui/ProjectCaseStudyModal';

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

const CASE_STUDIES: Record<
  'safepulse' | 'privacy-auditor' | 'humane-friction',
  ProjectCaseStudy
> = {
  safepulse: {
    id: 'safepulse',
    title: 'SafePulse — Client-Side Cyber Safety & Coercion Shield',
    domain: 'Cyber Child Safety',
    badge: 'Live Client-Side Engine',
    summary:
      'A deterministic, on-device heuristic layer that flags secrecy requests, platform-isolation tactics, urgency coercion, and doxxing pressure without sending messages to any server.',
    tags: [
      'TypeScript Heuristics',
      'Zero-Backend Privacy',
      'Humane Intervention UX',
      'WCAG AA Dual-Theme',
    ],
    impact: {
      problem:
        'Young users rarely recognize early-stage grooming or social coercion cues—like secrecy demands or off-platform migration—while traditional cloud moderation introduces surveillance risks and alert fatigue.',
      humanOutcome:
        'Surfaces calm, plain-English agency prompts directly in the browser before harm escalates, preserving user dignity and avoiding panic-inducing red lockouts.',
      principles: [
        'Zero-shame copy that reinforces the young user is in control',
        'Invisible during normal peer conversation to prevent false-positive fatigue',
        'Compound risk scoring that weighs combinations (e.g. secrecy + urgency)',
        'Local evidence preservation without silent parental surveillance',
      ],
    },
    architecture: {
      overview:
        'SafePulse runs synchronously inside the client runtime using non-overlapping token spans and weighted category scoring, ensuring sub-millisecond evaluation with zero network hops.',
      nodes: [
        {
          id: 'input',
          stage: 'Input',
          detail: 'Raw message text captured locally in the client composer or feed.',
          runtime: 'DOM / State',
        },
        {
          id: 'filter',
          stage: 'Local Privacy Filter',
          detail: 'Strips identifiers and evaluates deterministic regex & phrase boundaries on-device.',
          runtime: '< 1ms Local',
        },
        {
          id: 'reasoning',
          stage: 'Agent Reasoning',
          detail: 'Aggregates multi-signal weights (secrecy, urgency, isolation, PII leverage) into a risk tier.',
          runtime: 'Deterministic',
        },
        {
          id: 'intervention',
          stage: 'Humane UI Intervention',
          detail: 'Highlights inline risk tokens and presents a grounded, non-alarmist pause prompt.',
          runtime: 'Calm UX',
        },
      ],
      invariants: [
        'No user text is ever serialized to localStorage, cookies, or outbound fetch calls.',
        'All meter animations use GPU-composited scaleX transforms and degrade cleanly in Calm Mode.',
        'Overlapping pattern matches are deduplicated deterministically by start index and risk weight.',
      ],
    },
    security: {
      overview:
        'Privacy is the primary safety invariant: a child-protection tool must never become a secondary data-collection vector.',
      tradeoffs: [
        {
          title: 'Local Heuristics vs. Cloud LLM Classification',
          decision:
            'Chose deterministic client-side pattern analysis over remote LLM inference. While cloud models handle nuanced slang better, transmitting minors’ private messages introduces unacceptable breach and profiling liability.',
          guarantee: 'Zero Data Exfiltration',
        },
        {
          title: 'Advisory Friction vs. Hard Message Blocking',
          decision:
            'Uses gentle pauses and clear next actions instead of silent deletion, preventing adversarial workarounds while building digital literacy.',
          guarantee: 'Autonomy-First UX',
        },
        {
          title: 'Zero-Telemetry Diagnostics',
          decision:
            'No analytics pings, crash-report payloads, or behavioral fingerprints leave the browser session.',
          guarantee: '0 Third-Party Requests',
        },
      ],
    },
  },
  'privacy-auditor': {
    id: 'privacy-auditor',
    title: 'Agentic Repo & Privacy Auditor',
    domain: 'Agentic AI & Security',
    badge: 'Interactive Trace',
    summary:
      'Deterministic tool-use workflow that inspects security headers, third-party tracker scripts, and child-privacy compliance defaults.',
    tags: ['Agentic Pipelines', 'CSP / Headers', 'AADC Compliance'],
    impact: {
      problem:
        'Teams frequently ship accidental third-party trackers, permissive CSP headers, or manipulative defaults because privacy checks happen manually long after code review.',
      humanOutcome:
        'Turns Age-Appropriate Design Code (AADC) and zero-tracker checks into fast, repeatable engineering gates that developers can verify in seconds.',
      principles: [
        'Deterministic pass/fail checks before any generative reasoning runs',
        'Human-readable remediation traces instead of opaque compliance scores',
        'Audits both network surface (headers/scripts) and UX defaults (motion/consent)',
        'Designed for CI/CD pull-request annotations with minimal noise',
      ],
    },
    architecture: {
      overview:
        'A staged agent workflow pairs strict static/header parsers with a bounded reasoning layer so every compliance claim maps directly to verifiable artifacts.',
      nodes: [
        {
          id: 'input',
          stage: 'Input',
          detail: 'Target deployment URL, response headers, and repository manifest.',
          runtime: 'CLI / PR Hook',
        },
        {
          id: 'filter',
          stage: 'Local Privacy Filter',
          detail: 'Redacts secrets, auth tokens, and private env vars before inspection.',
          runtime: 'Zero-Leak Redactor',
        },
        {
          id: 'reasoning',
          stage: 'Agent Reasoning',
          detail: 'Cross-checks CSP directives, script origins, and AADC/COPPA policy rules.',
          runtime: 'Tool-Use Graph',
        },
        {
          id: 'intervention',
          stage: 'Humane UI Intervention',
          detail: 'Emits a concise, actionable audit trace with exact header and default fixes.',
          runtime: 'PR / Terminal UI',
        },
      ],
      invariants: [
        'Every reported violation links to an exact header, script origin, or config line.',
        'Read-only inspection permissions by default; no autonomous code mutation without approval.',
        'Reproducible JSON + terminal trace output for deterministic CI gating.',
      ],
    },
    security: {
      overview:
        'Built under least-privilege execution: the auditor inspects public headers and sanitized config files without requesting write tokens or storing repository contents.',
      tradeoffs: [
        {
          title: 'Static Policy Checks vs. Dynamic Headless Crawling',
          decision:
            'Prioritizes lightweight header and manifest inspection first to keep audit latency low, reserving headless browser verification for optional deep runs.',
          guarantee: 'Fast CI Feedback',
        },
        {
          title: 'Strict Secret Redaction Boundary',
          decision:
            'Filters `.env` patterns and authorization headers locally before any agent reasoning step executes.',
          guarantee: 'Credential Isolation',
        },
        {
          title: 'Zero Retention of Scanned Artifacts',
          decision:
            'Audit traces live strictly in ephemeral run memory and stdout with no external telemetry sink.',
          guarantee: 'Ephemeral Execution',
        },
      ],
    },
  },
  'humane-friction': {
    id: 'humane-friction',
    title: 'Humane Feed Friction Layer',
    domain: 'Cyber Mental Health',
    badge: 'Live Controls',
    summary:
      'Consent-first scroll speed-bumps that introduce calm stopping cues before doomscrolling sets in—without punitive lockouts.',
    tags: ['Attention Architecture', 'Calm UX', 'Zero Dark Patterns'],
    impact: {
      problem:
        'Infinite scroll removes natural stopping cues, driving compulsive late-night usage and attention fatigue—especially for younger users.',
      humanOutcome:
        'Restores natural chapter breaks and gentle time check-ins so users can step away intentionally without feeling shamed or locked out of their own tools.',
      principles: [
        'Graduated cues: invisible early, gentle chapter break at 20m, mindful pause at 30m+',
        'Zero guilt-tripping copy or punitive countdown walls',
        'Respects reduced-motion and Calm Mode preferences automatically',
        'User-controlled thresholds stored strictly on-device',
      ],
    },
    architecture: {
      overview:
        'A lightweight state machine tracks active session cadence in memory and injects non-intrusive visual dividers at natural content boundaries rather than mid-sentence.',
      nodes: [
        {
          id: 'input',
          stage: 'Input',
          detail: 'Active session duration and user-configured friction preference.',
          runtime: 'Client State',
        },
        {
          id: 'filter',
          stage: 'Local Privacy Filter',
          detail: 'Keeps session cadence strictly in ephemeral memory—never synced to user profiles.',
          runtime: 'On-Device Only',
        },
        {
          id: 'reasoning',
          stage: 'Agent Reasoning',
          detail: 'Maps session depth against calm thresholds (Flow → Nudge → Mindful Pause).',
          runtime: 'State Machine',
        },
        {
          id: 'intervention',
          stage: 'Humane UI Intervention',
          detail: 'Renders a calm stopping cue between cards with one-tap save & exit options.',
          runtime: '60fps / Calm UI',
        },
      ],
      invariants: [
        'Friction thresholds are always inspectable and reversible by the user.',
        'Never triggers abrupt modal jumps during active reading or form input.',
        'All transitions restrict animation strictly to opacity and transform.',
      ],
    },
    security: {
      overview:
        'Attention telemetry is sensitive behavioral data; Humane Feed Friction computes everything locally without ever logging screen-time histories to a backend.',
      tradeoffs: [
        {
          title: 'Local Session Timer vs. Cross-Device Screen-Time Sync',
          decision:
            'Keeps session counters ephemeral in the current browser tab rather than building a centralized behavioral profile across devices.',
          guarantee: 'Zero Behavioral Profiling',
        },
        {
          title: 'Soft Stopping Cues vs. Hard App Lockouts',
          decision:
            'Hard lockouts often cause frustration and immediate opt-out; calm chapter breaks sustain long-term healthy habits.',
          guarantee: 'Consent-First Friction',
        },
      ],
    },
  },
};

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

interface SpecTriggerButtonProps {
  projectTitle: string;
  calmMode: boolean;
  onClick: () => void;
}

function SpecTriggerButton({
  projectTitle,
  calmMode,
  onClick,
}: SpecTriggerButtonProps) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label={`Read architecture spec for ${projectTitle}`}
      whileTap={calmMode ? undefined : { scale: 0.97 }}
      transition={snappySpring}
      className="group/spec inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-hairline-strong bg-canvas px-3 py-1 font-mono text-[11px] text-ink hover:border-accent/60 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
    >
      <span>Read Architecture Spec</span>
      <ArrowRight
        className={cn(
          'h-3 w-3',
          !calmMode &&
            'transition-transform duration-150 ease-out group-hover/spec:translate-x-0.5'
        )}
        aria-hidden="true"
      />
    </motion.button>
  );
}

export function ProjectsBento() {
  const { fadeInUp, calmMode } = useMotionPreferences();
  const gridRef = useRef<HTMLDivElement | null>(null);
  const [hasFinePointer, setHasFinePointer] = useState<boolean>(false);
  const [selectedProject, setSelectedProject] =
    useState<ProjectCaseStudy | null>(null);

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

  const safePulse = CASE_STUDIES.safepulse;
  const privacyAuditor = CASE_STUDIES['privacy-auditor'];
  const humaneFriction = CASE_STUDIES['humane-friction'];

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
          browser—open any architecture spec to inspect the system design.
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
          layoutId={calmMode ? undefined : `card-container-${safePulse.id}`}
          initial={calmMode ? false : fadeInUp.initial}
          whileInView={fadeInUp.animate}
          viewport={{ once: true, amount: 0.15 }}
          transition={calmMode ? fadeInUp.transition : gentleSpring}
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
                <span>Flagship Interactive Sandbox • {safePulse.domain}</span>
              </span>
              <span className="rounded-full border border-hairline bg-canvas px-2.5 py-0.5 font-mono text-[10px] text-muted">
                {safePulse.badge}
              </span>
            </div>

            <motion.h3
              layoutId={calmMode ? undefined : `card-title-${safePulse.id}`}
              className="mt-3 text-xl font-semibold tracking-tight text-ink"
            >
              {safePulse.title}
            </motion.h3>
            <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-muted">
              {safePulse.summary}
            </p>

            <SafetyShieldSandbox />
          </div>

          <div className="relative z-0 mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
            <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
              {safePulse.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-md border border-hairline bg-canvas px-2 py-0.5 font-mono text-[11px] text-muted"
                >
                  {tag}
                </li>
              ))}
            </ul>

            <SpecTriggerButton
              projectTitle={safePulse.title}
              calmMode={calmMode}
              onClick={() => setSelectedProject(safePulse)}
            />
          </div>
        </motion.article>

        {/* Card 2: Agentic Repo & Privacy Auditor */}
        <motion.article
          data-bento-card="true"
          layoutId={calmMode ? undefined : `card-container-${privacyAuditor.id}`}
          initial={calmMode ? false : fadeInUp.initial}
          whileInView={fadeInUp.animate}
          viewport={{ once: true, amount: 0.2 }}
          transition={
            calmMode
              ? fadeInUp.transition
              : { ...gentleSpring, delay: 0.04 }
          }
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
                {privacyAuditor.domain}
              </span>
              <span className="rounded-full border border-hairline bg-canvas px-2.5 py-0.5 font-mono text-[10px] text-muted">
                {privacyAuditor.badge}
              </span>
            </div>

            <motion.h3
              layoutId={calmMode ? undefined : `card-title-${privacyAuditor.id}`}
              className="mt-3 text-lg font-medium tracking-tight text-ink"
            >
              {privacyAuditor.title}
            </motion.h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">
              {privacyAuditor.summary}
            </p>

            <AgenticAuditorPreview />
          </div>

          <div className="relative z-0 mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
            <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
              {privacyAuditor.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-md border border-hairline bg-canvas px-2 py-0.5 font-mono text-[11px] text-muted"
                >
                  {tag}
                </li>
              ))}
            </ul>

            <SpecTriggerButton
              projectTitle={privacyAuditor.title}
              calmMode={calmMode}
              onClick={() => setSelectedProject(privacyAuditor)}
            />
          </div>
        </motion.article>

        {/* Card 3: Humane Feed Friction Layer */}
        <motion.article
          data-bento-card="true"
          layoutId={calmMode ? undefined : `card-container-${humaneFriction.id}`}
          initial={calmMode ? false : fadeInUp.initial}
          whileInView={fadeInUp.animate}
          viewport={{ once: true, amount: 0.2 }}
          transition={
            calmMode
              ? fadeInUp.transition
              : { ...gentleSpring, delay: 0.08 }
          }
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
                {humaneFriction.domain}
              </span>
              <span className="rounded-full border border-hairline bg-canvas px-2.5 py-0.5 font-mono text-[10px] text-muted">
                {humaneFriction.badge}
              </span>
            </div>

            <motion.h3
              layoutId={calmMode ? undefined : `card-title-${humaneFriction.id}`}
              className="mt-3 text-lg font-medium tracking-tight text-ink"
            >
              {humaneFriction.title}
            </motion.h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">
              {humaneFriction.summary}
            </p>

            <HumaneFrictionPreview />
          </div>

          <div className="relative z-0 mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
            <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
              {humaneFriction.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-md border border-hairline bg-canvas px-2 py-0.5 font-mono text-[11px] text-muted"
                >
                  {tag}
                </li>
              ))}
            </ul>

            <SpecTriggerButton
              projectTitle={humaneFriction.title}
              calmMode={calmMode}
              onClick={() => setSelectedProject(humaneFriction)}
            />
          </div>
        </motion.article>
      </div>

      <ProjectCaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
