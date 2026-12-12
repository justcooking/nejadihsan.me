import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  Cpu,
  GitBranch,
  ShieldAlert,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from 'motion/react';
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
} from 'react';
import { snappySpring, useMotionPreferences } from '../../config/motion';
import { usePreferences } from '../../context/PreferencesContext';
import { useHasFinePointer } from '../../hooks/useDeviceCapabilities';
import { cn } from '../../lib/utils';

export type EngineeringNoteId =
  | 'fail-closed-media'
  | 'directed-multigraph'
  | 'consent-first-motion';

interface EngineeringNotesProps {
  expandedNoteId: EngineeringNoteId | null;
  onExpandedNoteChange: (id: EngineeringNoteId | null) => void;
}

/* -------------------------------------------------------------------------- */
/* Note 01 Interactive Widget: Select Tube Fail-Closed State Machine          */
/* -------------------------------------------------------------------------- */

type EdgeCaseId = 'spoof' | 'delete-all' | 'share-uri';

interface EdgeCaseScenario {
  id: EdgeCaseId;
  label: string;
  inputPayload: string;
  gateCheck: string;
  roomInvariant: string;
  verdict: string;
  explanation: string;
}

const SELECT_TUBE_SCENARIOS: readonly EdgeCaseScenario[] = [
  {
    id: 'spoof',
    label: 'Display-Name Spoof Attempt',
    inputPayload: 'channelName="Khan Academy" · id="UC_unverified_9xA2"',
    gateCheck: 'Canonical UC... Gate: ID mismatch against Room whitelist',
    roomInvariant: 'Name strings ignored — only canonical UC... IDs match',
    verdict: 'REJECTED · FAIL-CLOSED',
    explanation:
      'Impersonator channels clone display names and avatars. Select Tube ignores mutable handles and validates strictly against canonical UC... IDs stored in Room.',
  },
  {
    id: 'delete-all',
    label: 'Delete-All Channels Bypass Attempt',
    inputPayload: 'DELETE * FROM approved_channels → INSERT new_channel',
    gateCheck: 'first_batch_exemption_consumed = TRUE (immutable)',
    roomInvariant: '2-Hour Cooling-Off Lock enforced despite 0 active channels',
    verdict: 'BLOCKED · 02:00:00 LOCK',
    explanation:
      'Impulse users often clear their list hoping to re-trigger onboarding grace periods. Persisting the first-batch flag independently of row count closes the bypass.',
  },
  {
    id: 'share-uri',
    label: 'Unverified Share-Sheet URI',
    inputPayload: 'intent://youtu.be/dQw4w9WgXcQ?si=share_sheet (offline)',
    gateCheck: 'Canonical channel lookup unavailable / unverified',
    roomInvariant: 'Media3 playback queue remains empty on unresolved metadata',
    verdict: 'DENIED · FAIL-CLOSED',
    explanation:
      'Shortened share-sheet URLs omit channel IDs. If canonical resolution fails or times out, playback is denied by default rather than falling back to permissive play.',
  },
] as const;

function SelectTubeStateMachine() {
  const { calmMode } = usePreferences();
  const [selectedId, setSelectedId] = useState<EdgeCaseId>('spoof');

  const active =
    SELECT_TUBE_SCENARIOS.find((item) => item.id === selectedId) ??
    SELECT_TUBE_SCENARIOS[0];

  return (
    <div className="mt-5 rounded-2xl border border-hairline bg-canvas/80 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-3">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-muted">
          <ShieldCheck className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          <span>Interactive State Machine &bull; Fail-Closed Gate</span>
        </span>
        <span className="font-mono text-[10px] tabular-nums text-accent">
          3/3 Bypasses Rejected
        </span>
      </div>

      {/* Edge-case trigger buttons */}
      <div
        role="tablist"
        aria-label="Select Tube edge case scenarios"
        className="mt-3 flex flex-wrap gap-1.5"
      >
        {SELECT_TUBE_SCENARIOS.map((scenario) => {
          const isSelected = scenario.id === selectedId;
          return (
            <motion.button
              key={scenario.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedId(scenario.id)}
              whileTap={calmMode ? undefined : { scale: 0.97 }}
              transition={snappySpring}
              className={cn(
                'cursor-pointer rounded-full border px-3 py-1 font-mono text-[11px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
                isSelected
                  ? 'border-[var(--accent-border)] bg-accent-soft text-accent font-medium'
                  : 'border-hairline bg-surface text-muted hover:border-hairline-strong hover:text-ink'
              )}
            >
              {scenario.label}
            </motion.button>
          );
        })}
      </div>

      {/* Deterministic Pipeline Output */}
      <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        <div className="rounded-xl border border-hairline bg-surface p-3">
          <p className="font-mono text-[9px] uppercase tracking-wider text-muted">
            01 &middot; Incoming Payload
          </p>
          <code className="mt-1.5 block break-all font-mono text-[11px] leading-relaxed text-ink">
            {active.inputPayload}
          </code>
        </div>

        <div className="rounded-xl border border-hairline bg-surface p-3">
          <p className="font-mono text-[9px] uppercase tracking-wider text-muted">
            02 &middot; Canonical Gate + Room Flag
          </p>
          <p className="mt-1.5 font-mono text-[11px] leading-relaxed text-ink/90">
            {active.gateCheck}
          </p>
          <p className="mt-1 font-mono text-[10px] text-muted">
            {active.roomInvariant}
          </p>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-[var(--accent-border)] bg-accent-soft p-3">
          <p className="font-mono text-[9px] uppercase tracking-wider text-accent">
            03 &middot; Deterministic Verdict
          </p>
          <div className="mt-1.5 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-accent">
            <ShieldAlert className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{active.verdict}</span>
          </div>
          <p className="mt-1.5 text-[11px] leading-snug text-ink/85">
            {active.explanation}
          </p>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Note 02 Interactive Widget: Naive Tree vs. Cycle-Safe Directed Multigraph  */
/* -------------------------------------------------------------------------- */

type GraphModelMode = 'naive-tree' | 'directed-multigraph';

function GenealogyGraphComparison() {
  const { calmMode } = usePreferences();
  const [modelMode, setModelMode] = useState<GraphModelMode>(
    'directed-multigraph'
  );
  const [simulateCycle, setSimulateCycle] = useState<boolean>(false);

  return (
    <div className="mt-5 rounded-2xl border border-hairline bg-canvas/80 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-3">
        <div
          role="tablist"
          aria-label="Genealogy data model comparison"
          className="inline-flex items-center rounded-full border border-hairline bg-surface p-0.5"
        >
          {(
            [
              { id: 'naive-tree', label: 'Naive UI Tree' },
              { id: 'directed-multigraph', label: 'Cycle-Safe Multigraph' },
            ] as const
          ).map((tab) => {
            const isSelected = modelMode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setModelMode(tab.id);
                  setSimulateCycle(false);
                }}
                className={cn(
                  'cursor-pointer rounded-full px-3 py-1 font-mono text-[11px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
                  isSelected
                    ? 'bg-canvas text-ink font-medium shadow-xs'
                    : 'text-muted hover:text-ink'
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {modelMode === 'directed-multigraph' && (
          <motion.button
            type="button"
            onClick={() => setSimulateCycle((prev) => !prev)}
            whileTap={calmMode ? undefined : { scale: 0.96 }}
            transition={snappySpring}
            className={cn(
              'inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
              simulateCycle
                ? 'border-[var(--warn-border)] bg-[var(--warn-soft)] text-[var(--warn-ink)]'
                : 'border-hairline bg-surface text-muted hover:border-hairline-strong hover:text-ink'
            )}
          >
            <GitBranch className="h-3 w-3" aria-hidden="true" />
            <span>
              {simulateCycle
                ? 'CTE Trigger: Cycle Blocked'
                : 'Test Ancestor Cycle Edge'}
            </span>
          </motion.button>
        )}
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-12">
        {/* SVG Diagram */}
        <div className="rounded-xl border border-hairline bg-surface p-3 md:col-span-7">
          {modelMode === 'naive-tree' ? (
            <svg
              viewBox="0 0 340 156"
              role="img"
              aria-label="Broken naive tree duplicating nodes on pedigree collapse"
              className="h-36 w-full select-none"
            >
              {/* Broken duplicated edges */}
              <line
                x1="170"
                y1="26"
                x2="96"
                y2="74"
                stroke="var(--border-strong)"
                strokeWidth="1.2"
              />
              <line
                x1="170"
                y1="26"
                x2="244"
                y2="74"
                stroke="var(--border-strong)"
                strokeWidth="1.2"
              />
              <line
                x1="96"
                y1="74"
                x2="96"
                y2="128"
                stroke="var(--warn-stroke)"
                strokeWidth="1.5"
                strokeDasharray="4 3"
              />
              <line
                x1="244"
                y1="74"
                x2="244"
                y2="128"
                stroke="var(--warn-stroke)"
                strokeWidth="1.5"
                strokeDasharray="4 3"
              />

              {/* Root */}
              <rect
                x="130"
                y="14"
                width="80"
                height="24"
                rx="12"
                fill="var(--bg-canvas)"
                stroke="var(--border-strong)"
              />
              <text
                x="170"
                y="30"
                textAnchor="middle"
                className="fill-ink font-mono text-[10px]"
              >
                Ancestor A
              </text>

              {/* Branch 1 & 2 */}
              <rect
                x="56"
                y="62"
                width="80"
                height="24"
                rx="12"
                fill="var(--bg-canvas)"
                stroke="var(--border-strong)"
              />
              <text
                x="96"
                y="78"
                textAnchor="middle"
                className="fill-ink font-mono text-[10px]"
              >
                Parent B
              </text>

              <rect
                x="204"
                y="62"
                width="80"
                height="24"
                rx="12"
                fill="var(--bg-canvas)"
                stroke="var(--border-strong)"
              />
              <text
                x="244"
                y="78"
                textAnchor="middle"
                className="fill-ink font-mono text-[10px]"
              >
                Parent C
              </text>

              {/* Duplicated child nodes (opaque base + warn tint) */}
              <rect
                x="44"
                y="116"
                width="104"
                height="24"
                rx="12"
                fill="var(--bg-canvas)"
              />
              <rect
                x="44"
                y="116"
                width="104"
                height="24"
                rx="12"
                fill="var(--warn-soft)"
                stroke="var(--warn-stroke)"
                strokeWidth="1.2"
              />
              <text
                x="96"
                y="132"
                textAnchor="middle"
                fill="var(--warn-ink)"
                className="font-mono text-[10px] font-medium"
              >
                Child X (Dup #1)
              </text>

              <rect
                x="192"
                y="116"
                width="104"
                height="24"
                rx="12"
                fill="var(--bg-canvas)"
              />
              <rect
                x="192"
                y="116"
                width="104"
                height="24"
                rx="12"
                fill="var(--warn-soft)"
                stroke="var(--warn-stroke)"
                strokeWidth="1.2"
              />
              <text
                x="244"
                y="132"
                textAnchor="middle"
                fill="var(--warn-ink)"
                className="font-mono text-[10px] font-medium"
              >
                Child X (Dup #2)
              </text>
            </svg>
          ) : (
            <svg
              viewBox="0 0 340 156"
              role="img"
              aria-label="Cycle-safe directed multigraph converging cleanly on a single child node"
              className="h-36 w-full select-none"
            >
              {/* Clean converging DAG edges */}
              <line
                x1="170"
                y1="26"
                x2="96"
                y2="74"
                stroke="var(--accent-safety)"
                strokeWidth="1.5"
              />
              <line
                x1="170"
                y1="26"
                x2="244"
                y2="74"
                stroke="var(--accent-safety)"
                strokeWidth="1.5"
              />
              <line
                x1="96"
                y1="74"
                x2="170"
                y2="128"
                stroke="var(--accent-safety)"
                strokeWidth="1.5"
              />
              <line
                x1="244"
                y1="74"
                x2="170"
                y2="128"
                stroke="var(--accent-safety)"
                strokeWidth="1.5"
              />

              {/* Rejected cycle edge when toggled */}
              {simulateCycle && (
                <path
                  d="M 218 128 C 316 128, 316 26, 214 26"
                  fill="none"
                  stroke="var(--danger-stroke)"
                  strokeWidth="1.6"
                  strokeDasharray="4 3"
                />
              )}

              {/* Root */}
              <rect
                x="126"
                y="14"
                width="88"
                height="24"
                rx="12"
                fill="var(--bg-canvas)"
              />
              <rect
                x="126"
                y="14"
                width="88"
                height="24"
                rx="12"
                fill="var(--accent-safety-soft)"
                stroke="var(--accent-safety)"
                strokeWidth="1.4"
              />
              <text
                x="170"
                y="30"
                textAnchor="middle"
                className="fill-accent font-mono text-[10px] font-medium"
              >
                LCA: Ancestor A
              </text>

              {/* Parents */}
              <rect
                x="56"
                y="62"
                width="80"
                height="24"
                rx="12"
                fill="var(--bg-canvas)"
                stroke="var(--accent-safety)"
              />
              <text
                x="96"
                y="78"
                textAnchor="middle"
                className="fill-ink font-mono text-[10px]"
              >
                Parent B
              </text>

              <rect
                x="204"
                y="62"
                width="80"
                height="24"
                rx="12"
                fill="var(--bg-canvas)"
                stroke="var(--accent-safety)"
              />
              <text
                x="244"
                y="78"
                textAnchor="middle"
                className="fill-ink font-mono text-[10px]"
              >
                Parent C
              </text>

              {/* Converged single Child X */}
              <rect
                x="118"
                y="116"
                width="104"
                height="24"
                rx="12"
                fill="var(--bg-canvas)"
              />
              <rect
                x="118"
                y="116"
                width="104"
                height="24"
                rx="12"
                fill="var(--accent-safety-soft)"
                stroke="var(--accent-safety)"
                strokeWidth="1.4"
              />
              <text
                x="170"
                y="132"
                textAnchor="middle"
                className="fill-accent font-mono text-[10px] font-medium"
              >
                Child X (Unique)
              </text>
            </svg>
          )}
        </div>

        {/* Technical Readout */}
        <div className="flex flex-col justify-between gap-2.5 rounded-xl border border-hairline bg-surface p-3.5 md:col-span-5">
          {modelMode === 'naive-tree' ? (
            <>
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-[var(--warn-ink)]">
                  <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Single-Parent Tree Breaks</span>
                </div>
                <p className="text-xs leading-relaxed text-muted">
                  Pedigree collapse forces duplicate IDs, breaks React key
                  uniqueness, and corrupts kinship counts whenever two branches
                  share an ancestor.
                </p>
              </div>
              <code className="rounded-lg border border-hairline bg-canvas px-2.5 py-1.5 font-mono text-[10px] text-muted">
                Error: Duplicate node key &quot;child-x&quot;
              </code>
            </>
          ) : (
            <>
              <div className="space-y-1.5">
                <div
                  className={cn(
                    'inline-flex items-center gap-1.5 font-mono text-[11px] font-medium',
                    simulateCycle
                      ? 'text-[var(--danger-ink)]'
                      : 'text-accent'
                  )}
                >
                  {simulateCycle ? (
                    <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>
                    {simulateCycle
                      ? 'PostgreSQL Trigger Rejected Cycle'
                      : 'DAG Acyclicity + LCA Verified'}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-muted">
                  {simulateCycle
                    ? 'BEFORE INSERT recursive CTE detected Child X → Ancestor A loop and aborted the transaction before commit.'
                    : 'Child X keeps a single canonical UUID with dual parent edges; LCA resolves Ancestor A across both lineages deterministically.'}
                </p>
              </div>
              <code className="rounded-lg border border-hairline bg-canvas px-2.5 py-1.5 font-mono text-[10px] text-ink/90">
                {simulateCycle
                  ? "RAISE EXCEPTION 'Ancestry cycle detected'"
                  : 'WITH RECURSIVE ancestors AS (...) · LCA = A'}
              </code>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Note 03 Interactive Widget: Live Zero-Reflow & Calm Mode Inspector         */
/* -------------------------------------------------------------------------- */

const INSPECTOR_SPRING = { stiffness: 300, damping: 30 } as const;

function LiveMotionInspector() {
  const { calmMode, toggleCalmMode } = usePreferences();
  const hasFinePointer = useHasFinePointer();

  const surfaceRectRef = useRef<DOMRect | null>(null);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const glowOpacity = useSpring(0, INSPECTOR_SPRING);

  const isTrackingActive = !calmMode && hasFinePointer;

  useEffect(() => {
    if (!isTrackingActive) {
      glowOpacity.set(0);
      surfaceRectRef.current = null;
    }
  }, [isTrackingActive, glowOpacity]);

  useEffect(() => {
    const invalidate = () => {
      surfaceRectRef.current = null;
    };
    window.addEventListener('resize', invalidate, { passive: true });
    window.addEventListener('scroll', invalidate, { passive: true });
    return () => {
      window.removeEventListener('resize', invalidate);
      window.removeEventListener('scroll', invalidate);
    };
  }, []);

  const handlePointerEnter = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      if (!isTrackingActive || event.pointerType !== 'mouse') return;
      const rect = event.currentTarget.getBoundingClientRect();
      surfaceRectRef.current = rect;
      pointerX.set(event.clientX - rect.left);
      pointerY.set(event.clientY - rect.top);
      glowOpacity.set(1);
    },
    [isTrackingActive, pointerX, pointerY, glowOpacity]
  );

  const handlePointerMove = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      if (!isTrackingActive || event.pointerType !== 'mouse') return;
      let rect = surfaceRectRef.current;
      if (!rect) {
        rect = event.currentTarget.getBoundingClientRect();
        surfaceRectRef.current = rect;
      }
      pointerX.set(event.clientX - rect.left);
      pointerY.set(event.clientY - rect.top);
      glowOpacity.set(1);
    },
    [isTrackingActive, pointerX, pointerY, glowOpacity]
  );

  const handlePointerLeave = useCallback(() => {
    glowOpacity.set(0);
  }, [glowOpacity]);

  const spotlightBg = useMotionTemplate`radial-gradient(220px circle at ${pointerX}px ${pointerY}px, var(--accent-glow), transparent 72%)`;

  return (
    <div className="mt-5 rounded-2xl border border-hairline bg-canvas/80 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-3">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-muted">
          <Cpu className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          <span>Live Runtime Telemetry &bull; This Portfolio</span>
        </span>

        <motion.button
          type="button"
          onClick={toggleCalmMode}
          aria-pressed={calmMode}
          whileTap={calmMode ? undefined : { scale: 0.96 }}
          transition={snappySpring}
          className={cn(
            'inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
            calmMode
              ? 'border-[var(--accent-border)] bg-accent-soft text-accent'
              : 'border-hairline bg-surface text-ink hover:border-hairline-strong'
          )}
        >
          <Activity className="h-3 w-3 text-accent" aria-hidden="true" />
          <span>
            {calmMode
              ? 'Calm Mode: ON (Click to Test 60fps)'
              : 'Toggle Calm Mode'}
          </span>
        </motion.button>
      </div>

      {/* Interactive Pointer Probe Surface */}
      <div
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative mt-4 overflow-hidden rounded-xl border border-hairline bg-surface p-4"
      >
        {isTrackingActive && (
          <motion.div
            aria-hidden="true"
            style={{ background: spotlightBg, opacity: glowOpacity }}
            className="pointer-events-none absolute inset-0 z-0"
          />
        )}

        <div className="relative z-10 grid grid-cols-2 gap-3 sm:grid-cols-4 font-mono tabular-nums">
          <div className="rounded-lg border border-hairline bg-canvas/85 p-2.5">
            <p className="text-[9px] uppercase tracking-wider text-muted">
              Re-renders / move
            </p>
            <p className="mt-1 text-sm font-semibold text-accent">0</p>
          </div>

          <div className="rounded-lg border border-hairline bg-canvas/85 p-2.5">
            <p className="text-[9px] uppercase tracking-wider text-muted">
              DOMRect Strategy
            </p>
            <p className="mt-1 text-xs font-medium text-ink">
              {isTrackingActive ? 'Cached Ref' : 'Bypassed'}
            </p>
          </div>

          <div className="rounded-lg border border-hairline bg-canvas/85 p-2.5">
            <p className="text-[9px] uppercase tracking-wider text-muted">
              FLIP layoutId
            </p>
            <p className="mt-1 text-xs font-medium text-ink">
              {calmMode ? 'Stripped' : 'Active'}
            </p>
          </div>

          <div className="rounded-lg border border-hairline bg-canvas/85 p-2.5">
            <p className="text-[9px] uppercase tracking-wider text-muted">
              Compositor Props
            </p>
            <p className="mt-1 text-xs font-medium text-ink">
              transform / opacity
            </p>
          </div>
        </div>

        <p className="relative z-10 mt-3 font-mono text-[10px] text-muted">
          {isTrackingActive
            ? 'Move cursor across this panel — spotlight updates via MotionValue template without triggering React reconciliation.'
            : calmMode
              ? 'Calm Mode active — pointer tracking, magnetic displacement, and FLIP layoutId projection are cleanly disabled.'
              : 'Touch / coarse pointer detected — hover spotlights stay dormant to preserve battery and scroll smoothness.'}
        </p>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Note Definitions                                                           */
/* -------------------------------------------------------------------------- */

interface NoteDefinition {
  id: EngineeringNoteId;
  number: string;
  system: string;
  readTime: string;
  title: string;
  thesis: string;
  paragraphs: readonly string[];
  codeHighlights: readonly string[];
  renderWidget: () => ReactNode;
}

const ENGINEERING_NOTES: readonly NoteDefinition[] = [
  {
    id: 'fail-closed-media',
    number: '01',
    system: 'Select Tube',
    readTime: '3 min read',
    title: 'Fail-Closed Media Isolation & Anti-Bypass Timers',
    thesis:
      'Why willpower-based screen-time tools fail, and how deterministic state invariants protect children and adults.',
    paragraphs: [
      'Most digital-wellness wrappers fail because they rely on soft UI friction that a bored user can sidestep in two taps—or worse, they filter by mutable channel names that spoofers copy verbatim.',
      'Select Tube treats attention protection like a security boundary. Every playback request must pass a canonical UC... channel ID check against a local Room whitelist; if network resolution fails or returns a Shorts endpoint, the gate fails closed. For adults, an immutable Room flag guarantees that deleting all channels never resets the 2-hour cooling-off lock.',
    ],
    codeHighlights: [
      'Canonical UC... Gate',
      'Room first_batch_exemption_consumed',
      'BCrypt Master Password',
      'Media3 Accumulator',
    ],
    renderWidget: () => <SelectTubeStateMachine />,
  },
  {
    id: 'directed-multigraph',
    number: '02',
    system: 'MyRoots',
    readTime: '4 min read',
    title: 'Why Family Genealogy Is a Directed Multigraph, Not a Tree',
    thesis:
      'Standard UI tree components crash on real-world pedigree collapse and intermarriage; modeling kinship requires a DAG enforced at the database layer.',
    paragraphs: [
      'Textbook tree structures assume every node has exactly one parent path. Real multi-generational families break that assumption quickly through remarriages, half-siblings, and cousin intermarriage—causing naive tree UIs to duplicate nodes or corrupt relationship counts.',
      'MyRoots models lineage as a directed acyclic multigraph. Rather than trusting client-side validation, a PostgreSQL BEFORE INSERT recursive CTE trigger walks ancestor edges atomically and rejects any cycle before commit, while a TypeScript Lowest Common Ancestor (LCA) solver derives exact canonical kinship degrees.',
    ],
    codeHighlights: [
      'PostgreSQL Recursive CTE',
      'Directed Acyclic Multigraph',
      'LCA Kinship Solver',
      'React Flow + Dagre',
    ],
    renderWidget: () => <GenealogyGraphComparison />,
  },
  {
    id: 'consent-first-motion',
    number: '03',
    system: 'nejadihsan.me',
    readTime: '2 min read',
    title: 'Consent-First Motion & Zero-Reflow 60fps Surfaces',
    thesis:
      'Motion should clarify spatial hierarchy without taxing mobile GPUs or overwhelming neurodivergent and motion-sensitive users.',
    paragraphs: [
      'A portfolio that jitters on mid-range phones or ignores reduced-motion preferences undermines the craft it claims to showcase. Every interactive surface on this site caches DOMRect measurements outside pointermove and updates spotlights via MotionValue templates—producing zero React re-renders per pixel.',
      'When Calm Mode is active (or prefers-reduced-motion is set), the site does not merely slow animations down: it strips FLIP layoutId projection, disables magnetic pull and cursor spotlights, and degrades every modal and toast to an instant 80ms opacity fade.',
    ],
    codeHighlights: [
      'Cached DOMRect Ref',
      'useMotionTemplate',
      'layoutId Guard',
      'contain: strict',
    ],
    renderWidget: () => <LiveMotionInspector />,
  },
] as const;

export function EngineeringNotes({
  expandedNoteId,
  onExpandedNoteChange,
}: EngineeringNotesProps) {
  const { fadeInUp, calmMode } = useMotionPreferences();

  const toggleNote = (id: EngineeringNoteId) => {
    onExpandedNoteChange(expandedNoteId === id ? null : id);
  };

  return (
    <section
      id="craft"
      className="mx-auto w-full max-w-5xl px-6 py-16 sm:py-24"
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
            03 / Engineering Craft &amp; Notes
          </p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Invariants &amp; Technical Essays
          </h2>
        </div>
        <p className="max-w-sm text-xs leading-relaxed text-muted">
          Short interactive deep-dives into the state machines, database
          triggers, and rendering budgets behind my shipped systems.
        </p>
      </motion.div>

      <div className="divide-y divide-hairline overflow-hidden rounded-2xl border border-hairline bg-surface/75">
        {ENGINEERING_NOTES.map((note) => {
          const isOpen = expandedNoteId === note.id;

          return (
            <article key={note.id} id={`note-${note.id}`} className="group">
              <button
                type="button"
                onClick={() => toggleNote(note.id)}
                aria-expanded={isOpen}
                aria-controls={`note-panel-${note.id}`}
                className="flex w-full cursor-pointer items-start justify-between gap-4 px-5 py-5 text-left transition-colors hover:bg-surface-hover/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent sm:px-7 sm:py-6"
              >
                <div className="min-w-0 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] tabular-nums text-muted">
                    <span className="font-semibold text-accent">
                      NOTE {note.number}
                    </span>
                    <span aria-hidden="true" className="text-hairline-strong">
                      &bull;
                    </span>
                    <span className="rounded-full border border-hairline bg-canvas px-2 py-0.5 text-ink/85">
                      {note.system}
                    </span>
                    <span aria-hidden="true" className="text-hairline-strong">
                      &bull;
                    </span>
                    <span>{note.readTime}</span>
                  </div>

                  <h3 className="text-base font-semibold tracking-tight text-ink sm:text-lg">
                    {note.title}
                  </h3>
                  <p className="max-w-2xl text-xs leading-relaxed text-muted sm:text-sm">
                    {note.thesis}
                  </p>
                </div>

                <span
                  aria-hidden="true"
                  className={cn(
                    'mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-hairline bg-canvas text-muted group-hover:border-hairline-strong group-hover:text-ink',
                    isOpen && 'border-[var(--accent-border)] text-accent'
                  )}
                >
                  <ChevronDown
                    className={cn(
                      'h-4 w-4',
                      !calmMode && 'transition-transform duration-200 ease-out',
                      isOpen && 'rotate-180'
                    )}
                  />
                </span>
              </button>

              {/* Height-free CSS Grid 0fr -> 1fr accordion reveal */}
              <div
                id={`note-panel-${note.id}`}
                className={cn(
                  'grid',
                  !calmMode &&
                    'transition-[grid-template-rows,opacity] duration-250 ease-out',
                  isOpen
                    ? 'grid-rows-[1fr] opacity-100'
                    : 'grid-rows-[0fr] opacity-0'
                )}
              >
                <div className="overflow-hidden">
                  <div className="border-t border-hairline/70 px-5 pb-6 pt-5 sm:px-7 sm:pb-7">
                    <div className="max-w-2xl space-y-3.5 text-sm leading-relaxed text-ink/90">
                      {note.paragraphs.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {note.codeHighlights.map((chip) => (
                        <code
                          key={chip}
                          className="rounded-md border border-hairline bg-canvas px-2 py-0.5 font-mono text-[10px] text-muted"
                        >
                          {chip}
                        </code>
                      ))}
                    </div>

                    {isOpen && note.renderWidget()}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
