import { ArrowRight, ArrowUpRight, Lock, Shield } from 'lucide-react';
import { motion } from 'motion/react';
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
} from 'react';
import {
  gentleSpring,
  snappySpring,
  useMotionPreferences,
} from '../../config/motion';
import { cn } from '../../lib/utils';
import { CapturabicSandbox } from '../sandboxes/CapturabicSandbox';
import { IdeaMineSandbox } from '../sandboxes/IdeaMineSandbox';
import { MyRootsSandbox } from '../sandboxes/MyRootsSandbox';
import { QalbanionSandbox } from '../sandboxes/QalbanionSandbox';
import { SelectTubeSandbox } from '../sandboxes/SelectTubeSandbox';
import { GitHubIcon } from '../ui/GitHubIcon';
import {
  ProjectCaseStudyModal,
  type ProjectCaseStudy,
} from '../ui/ProjectCaseStudyModal';

type ProjectKey =
  | 'select-tube'
  | 'qalbanion'
  | 'ideamine'
  | 'myroots'
  | 'capturabic';

const CASE_STUDIES: Record<ProjectKey, ProjectCaseStudy> = {
  'select-tube': {
    id: 'select-tube',
    title: 'Select Tube',
    domain: 'Child-Safe Media Engine',
    badge: 'Kotlin · Jetpack Compose · Media3 · Room · BCrypt',
    visibility: 'Public',
    summary:
      'Intention-driven Android YouTube client that strips algorithmic feeds, Shorts, and autoplay—enforcing curated channel whitelists, 2-hour anti-impulse locks, and BCrypt-guarded Child Mode.',
    tags: ['Kotlin', 'Jetpack Compose', 'Media3', 'Room', 'BCrypt'],
    links: [
      {
        label: 'Site & APK v1.0.10',
        href: 'https://justcooking.github.io/Select-Tube',
      },
      {
        label: 'GitHub',
        href: 'https://github.com/justcooking/Select-Tube',
      },
    ],
    impact: {
      problem:
        'Mainstream video platforms optimize for watch-time via infinite recommendations and Shorts, pulling both adults and children into compulsive loops.',
      humanOutcome:
        'Restores deliberate viewing: adults face a 2-hour cooling-off lock before adding channels, while children stay strictly inside parent-approved canonical channels.',
      principles: [
        'Fail-closed channel isolation—unverified IDs are rejected by default',
        'Anti-impulse 2-hour cooling-off lock on new Adult Mode subscriptions',
        'Zero Shorts, zero algorithmic Home tab, zero autoplay rabbit holes',
        'Offline Room cache for approved channel metadata and local settings',
      ],
    },
    architecture: {
      overview:
        'Built natively in Kotlin with Jetpack Compose and Media3 ExoPlayer, backed by a local Room database that treats the approved channel list as the sole source of truth.',
      pipelineLabel: 'Channel URI -> Canonical ID Check -> Room Whitelist -> Media3 Playback',
      nodes: [
        {
          id: 'input',
          stage: 'Channel / Video Request',
          detail: 'User taps a video or requests a new channel addition in Compose UI.',
          runtime: 'Jetpack Compose',
        },
        {
          id: 'filter',
          stage: 'Canonical ID Isolation',
          detail: 'Resolves canonical channel ID and rejects Shorts or unapproved channels fail-closed.',
          runtime: 'Fail-Closed Gate',
        },
        {
          id: 'reasoning',
          stage: 'Policy & Lock Engine',
          detail: 'Verifies BCrypt parent PIN in Child Mode or enforces 2h cooling-off timer in Adult Mode.',
          runtime: 'Room + BCrypt',
        },
        {
          id: 'intervention',
          stage: 'Distraction-Free Playback',
          detail: 'Streams cleanly via Media3 with zero up-next recommendation overlays.',
          runtime: 'Media3',
        },
      ],
      invariants: [
        'Parent PINs are never stored in plaintext—hashed locally with salted BCrypt.',
        'If canonical channel verification fails or times out, playback is denied fail-closed.',
        'Shorts endpoints and recommendation shelves are omitted from the UI graph entirely.',
      ],
    },
    security: {
      overview:
        'Designed for child safety without cloud accounts or telemetry—all whitelists, PIN hashes, and cooling-off timestamps remain strictly on-device.',
      tradeoffs: [
        {
          title: 'Fail-Closed Canonical Channel Verification',
          decision:
            'Rejects any video whose canonical channel ID cannot be matched against the local Room whitelist, even if a handle or share link looks legitimate.',
          guarantee: 'Zero Whitelist Escape',
        },
        {
          title: 'Local BCrypt Parent Lock vs. Cloud Parental Accounts',
          decision:
            'Eliminates family account creation and server-side tracking by hashing the parent PIN on-device with BCrypt.',
          guarantee: 'Zero PII Collection',
        },
        {
          title: '2-Hour Cooling-Off Friction in Adult Mode',
          decision:
            'Deliberately adds reversible time friction to channel additions instead of relying on willpower alone.',
          guarantee: 'Anti-Impulse Guardrail',
        },
      ],
    },
  },
  qalbanion: {
    id: 'qalbanion',
    title: 'Qalbanion — "A companion for your heart"',
    domain: 'Anti-Streak Mental Health',
    badge: 'TypeScript · Offline-First · Quiet Cloud Sync',
    visibility: 'Public',
    summary:
      'Calm, offline-first personal reflection companion engineered with keystroke local autosave, zero streaks, zero guilt nudges, and strict entry-by-entry opt-in AI boundaries.',
    tags: ['TypeScript', 'Offline-First', 'Quiet Cloud Sync', 'Opt-In AI'],
    links: [
      { label: 'Live App', href: 'https://qalbanion.vercel.app' },
      { label: 'GitHub', href: 'https://github.com/justcooking/Qalbanion' },
    ],
    impact: {
      problem:
        'Most journaling and wellness apps borrow gamified streak counters and push-notification guilt loops that increase anxiety when users miss a day.',
      humanOutcome:
        'Provides a quiet, instant-open space that saves every keystroke locally and only invokes AI theme reflection when the user explicitly clicks opt-in.',
      principles: [
        'Zero streak counters, zero missed-day badges, zero retention dark patterns',
        'Instant local keystroke persistence so thoughts are never lost offline',
        'Entry-by-entry opt-in AI: nothing is analyzed in the background',
        'Quiet optional cloud sync that stays invisible during writing',
      ],
    },
    architecture: {
      overview:
        'Local storage is the primary write path so typing stays synchronous and 60fps; optional cloud sync and explicit AI theme extraction run only on deliberate user boundaries.',
      pipelineLabel: 'Keystroke -> Local Store -> Explicit Consent Gate -> Quiet Sync / Theme',
      nodes: [
        {
          id: 'input',
          stage: 'Keystroke Capture',
          detail: 'Writes directly to local browser state with debounced durable storage.',
          runtime: 'Local-First',
        },
        {
          id: 'filter',
          stage: 'Zero-Background Boundary',
          detail: 'Blocks automatic AI calls or sentiment scraping on saved entries.',
          runtime: 'Strict Opt-In',
        },
        {
          id: 'reasoning',
          stage: 'On-Demand Theme Pass',
          detail: 'Triggered only when the user explicitly taps Extract Theme on a single entry.',
          runtime: 'User-Initiated',
        },
        {
          id: 'intervention',
          stage: 'Calm Reflection Surface',
          detail: 'Surfaces a single gentle theme tag without scores, streaks, or nagging.',
          runtime: 'Humane UI',
        },
      ],
      invariants: [
        'Unconsented entries never leave the device for AI inference.',
        'Core writing and reading flows work 100% offline with zero degraded UI.',
        'No behavioral streak state exists in the schema.',
      ],
    },
    security: {
      overview:
        'Emotional reflections are among the most sensitive data a person writes; Qalbanion enforces an explicit per-entry consent boundary before any external processing.',
      tradeoffs: [
        {
          title: 'Entry-by-Entry Opt-In AI vs. Automatic Insights',
          decision:
            'Refuses background batch summarization across journals so users decide which individual reflections, if any, are ever processed.',
          guarantee: 'Explicit Consent Boundary',
        },
        {
          title: 'Local-First Persistence vs. Server-Required Drafts',
          decision:
            'Keeps the primary scratchpad local so the app remains usable without login friction or network dependency.',
          guarantee: 'Offline Autonomy',
        },
      ],
    },
  },
  ideamine: {
    id: 'ideamine',
    title: 'IdeaMine — Personal Idea Vault',
    domain: 'Local-First AI Knowledge Vault',
    badge: 'React 19 · Tailwind v4 · Supabase RLS & Edge Functions · Gemini',
    visibility: 'Private Repo',
    summary:
      'High-speed personal idea vault combining Supabase Row-Level Security, Edge Functions, and hybrid local fuzzy recall + Gemini semantic linking.',
    tags: [
      'React 19',
      'Tailwind v4',
      'Supabase RLS',
      'Edge Functions',
      'Gemini',
    ],
    links: [{ label: 'Live App', href: 'https://ideamine-iota.vercel.app' }],
    impact: {
      problem:
        'Fleeting engineering and product ideas scatter across chat drafts and notes apps, losing semantic connections between related concepts over time.',
      humanOutcome:
        'Captures ideas in milliseconds with local fuzzy recall while surfacing latent cross-note links via secure Edge Functions.',
      principles: [
        'Instant local fuzzy filtering before any remote semantic query completes',
        'Strict Supabase Row-Level Security isolating every user vault at the DB layer',
        'API keys and Gemini prompts sealed inside Supabase Edge Functions',
        'Keyboard-first capture and graph exploration with minimal visual noise',
      ],
    },
    architecture: {
      overview:
        'Pairs a fast client-side fuzzy index with Supabase PostgreSQL (RLS-enforced) and Edge Functions that orchestrate Gemini semantic linking without exposing secrets.',
      pipelineLabel: 'Note Input -> Local Fuzzy Index -> RLS Edge Function -> Semantic Graph',
      nodes: [
        {
          id: 'input',
          stage: 'Rapid Capture',
          detail: 'Captures raw idea snippets in React 19 with immediate optimistic UI.',
          runtime: 'React 19',
        },
        {
          id: 'filter',
          stage: 'Local Fuzzy Recall',
          detail: 'Runs instant client-side lexical matching for zero-latency retrieval.',
          runtime: 'In-Memory',
        },
        {
          id: 'reasoning',
          stage: 'Edge Semantic Linking',
          detail: 'Supabase Edge Function invokes Gemini to score conceptual neighbors.',
          runtime: 'Edge + Gemini',
        },
        {
          id: 'intervention',
          stage: 'Connected Vault UI',
          detail: 'Illuminates related nodes and confidence scores inside the workspace.',
          runtime: 'RLS Scoped',
        },
      ],
      invariants: [
        'Every database query is constrained by auth.uid() via PostgreSQL RLS policies.',
        'Gemini API credentials exist exclusively in Edge Function environment secrets.',
        'Local fuzzy search continues working even if the semantic Edge Function is offline.',
      ],
    },
    security: {
      overview:
        'Defense-in-depth between client UX and database storage: client code never holds model keys and cannot query across tenant boundaries.',
      tradeoffs: [
        {
          title: 'Hybrid Local Fuzzy + Edge Semantic Search',
          decision:
            'Serves instant local matches immediately and layers Edge Function semantic results asynchronously, avoiding sluggish search spinners.',
          guarantee: 'Sub-20ms Perceived Recall',
        },
        {
          title: 'Database-Enforced RLS vs. App-Layer Auth Checks',
          decision:
            'Pushes authorization into PostgreSQL Row-Level Security policies so even a buggy client query cannot leak another user’s vault.',
          guarantee: 'Strict Tenant Isolation',
        },
      ],
    },
  },
  myroots: {
    id: 'myroots',
    title: 'MyRoots — Directed Multigraph Genealogy',
    domain: 'Graph Data Engineering',
    badge: 'TypeScript · React Flow · Dagre · PostgreSQL Recursive Triggers',
    visibility: 'Private Repo',
    summary:
      'Mathematically sound family-tree engine modeling kinship as a directed acyclic multigraph with automatic Dagre layout, Lowest Common Ancestor (LCA) kinship resolution, and PostgreSQL cycle-prevention triggers.',
    tags: [
      'TypeScript',
      'React Flow',
      'Dagre',
      'PostgreSQL Recursive Triggers',
    ],
    impact: {
      problem:
        'Standard tree structures break on complex real-world lineages (remarriages, pedigree collapse, multi-branch ancestry) and allow corrupt circular parent links.',
      humanOutcome:
        'Lets families map nuanced multi-generational lineages with instant canonical kinship degree lookup and database-level structural integrity.',
      principles: [
        'Directed multigraph schema supporting complex multi-parent and cousin lineages',
        'Lowest Common Ancestor (LCA) computation for exact canonical kinship degrees',
        'Database-enforced acyclicity via recursive PostgreSQL CTE triggers',
        'Clean hierarchical readability via Dagre layout inside React Flow',
      ],
    },
    architecture: {
      overview:
        'Combines a React Flow + Dagre interactive canvas with a PostgreSQL graph schema guarded by recursive triggers that reject ancestry cycles before commit.',
      pipelineLabel: 'Edge Mutation -> Recursive Cycle Trigger -> Dagre Layout -> LCA Kinship UI',
      nodes: [
        {
          id: 'input',
          stage: 'Lineage Mutation',
          detail: 'User links two family nodes or selects a pair to inspect kinship.',
          runtime: 'React Flow',
        },
        {
          id: 'filter',
          stage: 'Recursive Cycle Trigger',
          detail: 'PostgreSQL BEFORE INSERT/UPDATE CTE walks ancestors to block loops.',
          runtime: 'PostgreSQL',
        },
        {
          id: 'reasoning',
          stage: 'LCA & Degree Solver',
          detail: 'Computes shortest ancestor paths to derive canonical relationship degree.',
          runtime: 'TypeScript DAG',
        },
        {
          id: 'intervention',
          stage: 'Dagre Multigraph View',
          detail: 'Renders crisp generational ranks and highlights the connecting path.',
          runtime: 'Dagre Canvas',
        },
      ],
      invariants: [
        'No node can ever become its own ancestor—enforced atomically in PostgreSQL.',
        'LCA kinship calculations handle multiple common ancestors deterministically.',
        'Layout coordinates recompute cleanly without overlapping sibling ranks.',
      ],
    },
    security: {
      overview:
        'Genealogy records contain sensitive living-family PII; structural invariants are enforced at the database layer rather than trusting client-side validation.',
      tradeoffs: [
        {
          title: 'PostgreSQL Recursive Triggers vs. Client-Only Validation',
          decision:
            'Accepts a small write-time CTE traversal cost in PostgreSQL to guarantee graph acyclicity across every API client and migration.',
          guarantee: 'Mathematically Acyclic DB',
        },
        {
          title: 'Private Repository & Controlled Walkthroughs',
          decision:
            'Keeps family-domain schemas and test fixtures private while demonstrating the core LCA graph solver interactively.',
          guarantee: 'Data Minimization',
        },
      ],
    },
  },
  capturabic: {
    id: 'capturabic',
    title: 'Capturabic — Local-First Video Language Lab',
    domain: 'Browser Extension & Spaced Repetition',
    badge: 'Manifest V3 · WXT · React · IndexedDB · ts-fsrs',
    visibility: 'Private Repo',
    summary:
      'Manifest V3 browser extension turning Arabic YouTube videos into an interactive immersion lab with clickable morphological breakdowns, root/lemma lookup, and local IndexedDB FSRS spaced repetition.',
    tags: ['Manifest V3', 'WXT', 'React', 'IndexedDB', 'ts-fsrs'],
    impact: {
      problem:
        'Arabic learners watching native video content constantly lose flow switching between YouTube, root dictionaries, and external flashcard apps.',
      humanOutcome:
        'Overlays interactive bilingual captions directly on video playback—one click reveals root, lemma, and POS, and schedules review locally with FSRS.',
      principles: [
        'Zero-friction immersion: morphological lookup inside the video player',
        'Local-first IndexedDB flashcard deck powered by ts-fsrs scheduling',
        'Manifest V3 isolated content-script UI with zero page style leakage',
        'Works without creating an external account or syncing watch history',
      ],
    },
    architecture: {
      overview:
        'Built with WXT and React on Manifest V3, injecting a Shadow DOM caption overlay that tokenizes Arabic subtitles and persists review cards directly into IndexedDB via ts-fsrs.',
      pipelineLabel: 'Caption Track -> Arabic Tokenizer -> Morphology Lookup -> IndexedDB FSRS',
      nodes: [
        {
          id: 'input',
          stage: 'Caption Stream',
          detail: 'Intercepts active YouTube subtitle cues inside the MV3 content script.',
          runtime: 'WXT MV3',
        },
        {
          id: 'filter',
          stage: 'RTL Token Boundary',
          detail: 'Segments Arabic surface forms while preserving diacritics and punctuation.',
          runtime: 'Local Parser',
        },
        {
          id: 'reasoning',
          stage: 'Morphology & FSRS Engine',
          detail: 'Resolves root, lemma, and POS, then calculates optimal next review interval.',
          runtime: 'ts-fsrs',
        },
        {
          id: 'intervention',
          stage: 'Shadow DOM Overlay',
          detail: 'Renders interactive chips and saves cards straight to IndexedDB.',
          runtime: 'IndexedDB',
        },
      ],
      invariants: [
        'Watch history and saved vocabulary stay strictly inside browser IndexedDB.',
        'Shadow DOM isolation prevents YouTube CSS updates from breaking extension UI.',
        'FSRS intervals compute deterministically client-side with zero cloud dependency.',
      ],
    },
    security: {
      overview:
        'Minimal Manifest V3 host permissions scoped strictly to video playback pages—zero analytics, zero remote history logging.',
      tradeoffs: [
        {
          title: 'IndexedDB + ts-fsrs vs. Cloud Flashcard Sync',
          decision:
            'Stores all decks and review logs locally in IndexedDB so lookup and scheduling are instantaneous and private by default.',
          guarantee: 'Zero Watch-History Tracking',
        },
        {
          title: 'Strict MV3 Content-Script Isolation',
          decision:
            'Mounts React UI inside an encapsulated Shadow Root instead of mutating host DOM styles globally.',
          guarantee: 'Zero Host Leakage',
        },
      ],
    },
  },
};

interface ArchiveSystem {
  name: string;
  visibility: 'Public' | 'Private';
  summary: string;
  stack: string;
  liveUrl?: string;
  githubUrl?: string;
}

const MORE_SHIPPED_SYSTEMS: readonly ArchiveSystem[] = [
  {
    name: 'PillRem',
    visibility: 'Public',
    summary:
      'Clinical offline medication tracker with exact AlarmManager scheduling, strict WCAG AAA Clinical Blue contrast, and automated GitHub Actions APK releases.',
    stack: 'Kotlin · Jetpack Compose · AlarmManager · WCAG AAA',
    githubUrl: 'https://github.com/justcooking/PillRem',
  },
  {
    name: 'Ihsanify',
    visibility: 'Private',
    summary:
      'Prayer-anchored daily planner featuring adhan-js calculations, IndexedDB offline state, Google Calendar REST sync, and single-key shortcuts (1–5, T, L).',
    stack: 'React 19 · adhan-js · IndexedDB · Google Calendar API',
    liveUrl: 'https://ihsanify.vercel.app',
  },
  {
    name: 'Hilm Radio',
    visibility: 'Private',
    summary:
      'Distraction-free minimal retro web radio powered by a Java Spring Boot + NewPipeExtractor + SQLite audio proxy bundled with React into a single executable JAR.',
    stack: 'Java Spring Boot · NewPipeExtractor · SQLite · React',
  },
  {
    name: 'Hifz Journal',
    visibility: 'Public',
    summary:
      '114-surah spaced revision queue with overdue tracker and daily activity heatmap.',
    stack: 'JavaScript · Spaced Revision · Activity Heatmap',
    liveUrl: 'https://quran-journal.vercel.app',
    githubUrl: 'https://github.com/justcooking/Quran-Journal',
  },
] as const;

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

  const selectTube = CASE_STUDIES['select-tube'];
  const qalbanion = CASE_STUDIES.qalbanion;
  const ideamine = CASE_STUDIES.ideamine;
  const myroots = CASE_STUDIES.myroots;
  const capturabic = CASE_STUDIES.capturabic;

  return (
    <section
      id="work"
      className="mx-auto w-full max-w-5xl px-6 py-16 sm:py-24"
    >
      <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-accent">
            02 / Shipped Systems &amp; Sandboxes
          </p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Flagship Engineering Work
          </h2>
        </div>
        <p className="max-w-sm text-xs leading-relaxed text-muted">
          Real shipped apps and interactive architecture demos—test each
          mechanism inline or open the full system spec.
        </p>
      </div>

      {/* 6-column desktop Bento (Hero 2-col span, 3x 1-col row, Wide 2-col span) */}
      <div
        ref={gridRef}
        onMouseMove={handleGridMouseMove}
        onMouseLeave={handleGridMouseLeave}
        className="group/bento grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6"
      >
        {/* 1. Select Tube (2-Column Hero Span) */}
        <motion.article
          data-bento-card="true"
          layoutId={calmMode ? undefined : `card-container-${selectTube.id}`}
          initial={calmMode ? false : fadeInUp.initial}
          whileInView={fadeInUp.animate}
          viewport={{ once: true, amount: 0.15 }}
          transition={calmMode ? fadeInUp.transition : gentleSpring}
          className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-hairline bg-surface p-6 md:col-span-2 lg:col-span-6"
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
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/35 bg-accent-soft px-2.5 py-0.5 font-mono text-[10px] font-medium text-accent">
                  <Shield className="h-3 w-3" aria-hidden="true" />
                  <span>{selectTube.visibility}</span>
                </span>
                <span className="font-mono text-[11px] text-muted">
                  {selectTube.badge}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href="https://justcooking.github.io/Select-Tube"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-hairline bg-canvas px-2.5 py-1 font-mono text-[10px] text-ink hover:border-accent/60 hover:text-accent"
                >
                  <span>Site &amp; APK v1.0.10</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
                <a
                  href="https://github.com/justcooking/Select-Tube"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-canvas px-2.5 py-1 font-mono text-[10px] text-muted hover:border-hairline-strong hover:text-ink"
                >
                  <GitHubIcon className="h-3 w-3" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>

            <motion.h3
              layoutId={calmMode ? undefined : `card-title-${selectTube.id}`}
              className="mt-3 text-xl font-semibold tracking-tight text-ink"
            >
              {selectTube.title}
            </motion.h3>
            <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-muted">
              {selectTube.summary}
            </p>

            <SelectTubeSandbox />
          </div>

          <div className="relative z-0 mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
            <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
              {selectTube.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-md border border-hairline bg-canvas px-2 py-0.5 font-mono text-[11px] text-muted"
                >
                  {tag}
                </li>
              ))}
            </ul>

            <SpecTriggerButton
              projectTitle={selectTube.title}
              calmMode={calmMode}
              onClick={() => setSelectedProject(selectTube)}
            />
          </div>
        </motion.article>

        {/* 2. Qalbanion (1-Column) */}
        <motion.article
          data-bento-card="true"
          layoutId={calmMode ? undefined : `card-container-${qalbanion.id}`}
          initial={calmMode ? false : fadeInUp.initial}
          whileInView={fadeInUp.animate}
          viewport={{ once: true, amount: 0.15 }}
          transition={
            calmMode ? fadeInUp.transition : { ...gentleSpring, delay: 0.03 }
          }
          className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-hairline bg-surface p-5 md:col-span-1 lg:col-span-2"
        >
          {isBorderGlowActive && (
            <div
              aria-hidden="true"
              style={borderGlowStyle}
              className="pointer-events-none absolute inset-0 z-10 rounded-2xl p-px opacity-0 transition-opacity duration-200 group-hover/bento:opacity-100"
            />
          )}

          <div className="relative z-0 flex flex-1 flex-col">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-full border border-accent/35 bg-accent-soft px-2 py-0.5 font-mono text-[10px] font-medium text-accent">
                {qalbanion.visibility}
              </span>
              <div className="flex items-center gap-1.5">
                <a
                  href="https://qalbanion.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-hairline bg-canvas px-2 py-0.5 font-mono text-[10px] text-ink hover:border-accent/60 hover:text-accent"
                >
                  <span>Live App</span>
                  <ArrowUpRight className="h-2.5 w-2.5" aria-hidden="true" />
                </a>
                <a
                  href="https://github.com/justcooking/Qalbanion"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Qalbanion GitHub repository"
                  className="inline-flex items-center gap-1 rounded-full border border-hairline bg-canvas px-2 py-0.5 font-mono text-[10px] text-muted hover:border-hairline-strong hover:text-ink"
                >
                  <GitHubIcon className="h-2.5 w-2.5" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>

            <motion.h3
              layoutId={calmMode ? undefined : `card-title-${qalbanion.id}`}
              className="mt-3 text-base font-semibold tracking-tight text-ink"
            >
              {qalbanion.title}
            </motion.h3>
            <p className="mt-1 font-mono text-[10px] text-muted">
              {qalbanion.badge}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-muted">
              {qalbanion.summary}
            </p>

            <QalbanionSandbox />
          </div>

          <div className="relative z-0 mt-4 flex items-center justify-end border-t border-hairline pt-3.5">
            <SpecTriggerButton
              projectTitle={qalbanion.title}
              calmMode={calmMode}
              onClick={() => setSelectedProject(qalbanion)}
            />
          </div>
        </motion.article>

        {/* 3. IdeaMine (1-Column) */}
        <motion.article
          data-bento-card="true"
          layoutId={calmMode ? undefined : `card-container-${ideamine.id}`}
          initial={calmMode ? false : fadeInUp.initial}
          whileInView={fadeInUp.animate}
          viewport={{ once: true, amount: 0.15 }}
          transition={
            calmMode ? fadeInUp.transition : { ...gentleSpring, delay: 0.06 }
          }
          className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-hairline bg-surface p-5 md:col-span-1 lg:col-span-2"
        >
          {isBorderGlowActive && (
            <div
              aria-hidden="true"
              style={borderGlowStyle}
              className="pointer-events-none absolute inset-0 z-10 rounded-2xl p-px opacity-0 transition-opacity duration-200 group-hover/bento:opacity-100"
            />
          )}

          <div className="relative z-0 flex flex-1 flex-col">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 rounded-full border border-hairline bg-canvas px-2 py-0.5 font-mono text-[10px] text-muted">
                <Lock className="h-2.5 w-2.5" aria-hidden="true" />
                <span>{ideamine.visibility}</span>
              </span>
              <a
                href="https://ideamine-iota.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-hairline bg-canvas px-2 py-0.5 font-mono text-[10px] text-ink hover:border-accent/60 hover:text-accent"
              >
                <span>Live App</span>
                <ArrowUpRight className="h-2.5 w-2.5" aria-hidden="true" />
              </a>
            </div>

            <motion.h3
              layoutId={calmMode ? undefined : `card-title-${ideamine.id}`}
              className="mt-3 text-base font-semibold tracking-tight text-ink"
            >
              {ideamine.title}
            </motion.h3>
            <p className="mt-1 font-mono text-[10px] text-muted">
              {ideamine.badge}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-muted">
              {ideamine.summary}
            </p>

            <IdeaMineSandbox />
          </div>

          <div className="relative z-0 mt-4 flex items-center justify-end border-t border-hairline pt-3.5">
            <SpecTriggerButton
              projectTitle={ideamine.title}
              calmMode={calmMode}
              onClick={() => setSelectedProject(ideamine)}
            />
          </div>
        </motion.article>

        {/* 4. MyRoots (1-Column) */}
        <motion.article
          data-bento-card="true"
          layoutId={calmMode ? undefined : `card-container-${myroots.id}`}
          initial={calmMode ? false : fadeInUp.initial}
          whileInView={fadeInUp.animate}
          viewport={{ once: true, amount: 0.15 }}
          transition={
            calmMode ? fadeInUp.transition : { ...gentleSpring, delay: 0.09 }
          }
          className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-hairline bg-surface p-5 md:col-span-2 lg:col-span-2"
        >
          {isBorderGlowActive && (
            <div
              aria-hidden="true"
              style={borderGlowStyle}
              className="pointer-events-none absolute inset-0 z-10 rounded-2xl p-px opacity-0 transition-opacity duration-200 group-hover/bento:opacity-100"
            />
          )}

          <div className="relative z-0 flex flex-1 flex-col">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 rounded-full border border-hairline bg-canvas px-2 py-0.5 font-mono text-[10px] text-muted">
                <Lock className="h-2.5 w-2.5" aria-hidden="true" />
                <span>{myroots.visibility}</span>
              </span>
              <span className="font-mono text-[10px] text-muted">
                Walkthrough on request
              </span>
            </div>

            <motion.h3
              layoutId={calmMode ? undefined : `card-title-${myroots.id}`}
              className="mt-3 text-base font-semibold tracking-tight text-ink"
            >
              {myroots.title}
            </motion.h3>
            <p className="mt-1 font-mono text-[10px] text-muted">
              {myroots.badge}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-muted">
              {myroots.summary}
            </p>

            <MyRootsSandbox />
          </div>

          <div className="relative z-0 mt-4 flex items-center justify-end border-t border-hairline pt-3.5">
            <SpecTriggerButton
              projectTitle={myroots.title}
              calmMode={calmMode}
              onClick={() => setSelectedProject(myroots)}
            />
          </div>
        </motion.article>

        {/* 5. Capturabic (2-Column Wide Span) */}
        <motion.article
          data-bento-card="true"
          layoutId={calmMode ? undefined : `card-container-${capturabic.id}`}
          initial={calmMode ? false : fadeInUp.initial}
          whileInView={fadeInUp.animate}
          viewport={{ once: true, amount: 0.15 }}
          transition={
            calmMode ? fadeInUp.transition : { ...gentleSpring, delay: 0.05 }
          }
          className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-hairline bg-surface p-6 md:col-span-2 lg:col-span-6"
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
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full border border-hairline bg-canvas px-2.5 py-0.5 font-mono text-[10px] text-muted">
                  <Lock className="h-3 w-3" aria-hidden="true" />
                  <span>{capturabic.visibility}</span>
                </span>
                <span className="font-mono text-[11px] text-muted">
                  {capturabic.badge}
                </span>
              </div>
              <span className="rounded-full border border-hairline bg-canvas px-2.5 py-0.5 font-mono text-[10px] text-accent">
                Local-First Immersion Lab
              </span>
            </div>

            <motion.h3
              layoutId={calmMode ? undefined : `card-title-${capturabic.id}`}
              className="mt-3 text-xl font-semibold tracking-tight text-ink"
            >
              {capturabic.title}
            </motion.h3>
            <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-muted">
              {capturabic.summary}
            </p>

            <CapturabicSandbox />
          </div>

          <div className="relative z-0 mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
            <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
              {capturabic.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-md border border-hairline bg-canvas px-2 py-0.5 font-mono text-[11px] text-muted"
                >
                  {tag}
                </li>
              ))}
            </ul>

            <SpecTriggerButton
              projectTitle={capturabic.title}
              calmMode={calmMode}
              onClick={() => setSelectedProject(capturabic)}
            />
          </div>
        </motion.article>
      </div>

      {/* Compact "More Shipped Systems" Monospace Archive */}
      <div className="mt-12 rounded-2xl border border-hairline bg-surface/65 p-5 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-3">
          <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-ink">
            More Shipped Systems
          </h3>
          <span className="font-mono text-[10px] text-muted">
            Production Archive · Public &amp; Private Builds
          </span>
        </div>

        <ul className="divide-y divide-hairline">
          {MORE_SHIPPED_SYSTEMS.map((system) => (
            <li
              key={system.name}
              className="flex flex-col gap-2 py-3.5 first:pt-1 last:pb-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
            >
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-semibold text-ink">
                    {system.name}
                  </span>
                  <span
                    className={cn(
                      'rounded-full border px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider',
                      system.visibility === 'Public'
                        ? 'border-accent/35 bg-accent-soft text-accent'
                        : 'border-hairline bg-canvas text-muted'
                    )}
                  >
                    {system.visibility}
                  </span>
                  <span className="font-mono text-[10px] text-muted">
                    {system.stack}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-muted">
                  {system.summary}
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-2">
                {system.liveUrl && (
                  <a
                    href={system.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-hairline bg-canvas px-2.5 py-1 font-mono text-[10px] text-ink hover:border-accent/60 hover:text-accent"
                  >
                    <span>Live</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                )}
                {system.githubUrl && (
                  <a
                    href={system.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-canvas px-2.5 py-1 font-mono text-[10px] text-muted hover:border-hairline-strong hover:text-ink"
                  >
                    <GitHubIcon className="h-3 w-3" />
                    <span>GitHub</span>
                  </a>
                )}
                {!system.liveUrl && !system.githubUrl && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-hairline bg-canvas px-2.5 py-1 font-mono text-[10px] text-muted">
                    <Lock className="h-2.5 w-2.5" aria-hidden="true" />
                    <span>Private Build</span>
                  </span>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>

      <ProjectCaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
