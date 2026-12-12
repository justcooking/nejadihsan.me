import type { ProjectCaseStudy } from '../components/ui/ProjectCaseStudyModal';

export type ProjectKey =
  | 'select-tube'
  | 'qalbanion'
  | 'ideamine'
  | 'myroots'
  | 'capturabic';

export interface ArchiveSystem {
  name: string;
  visibility: 'Public' | 'Private';
  summary: string;
  stack: string;
  liveUrl?: string;
  githubUrl?: string;
}

export const CASE_STUDIES: Record<ProjectKey, ProjectCaseStudy> = {
  'select-tube': {
    id: 'select-tube',
    title: 'Select Tube',
    domain: 'Child-Safe Media Engine',
    badge: 'Kotlin · Jetpack Compose · Media3 · Room · BCrypt',
    visibility: 'Public',
    summary:
      'Intention-driven Android YouTube client that strips algorithmic feeds, Shorts, and autoplay—enforcing curated channel whitelists, 2-hour anti-impulse locks, active bedtime schedules, and a BCrypt-guarded Child Mode.',
    tags: ['Kotlin', 'Jetpack Compose', 'Media3', 'Room', 'BCrypt'],
    links: [
      {
        label: 'Site & APK v1.0.10',
        href: 'https://justcooking.github.io/Select-Tube/',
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
        'Restores deliberate viewing: adults face an anti-bypass 2-hour cooling-off lock on new channels, while children stay inside parent-approved canonical channels with active bedtime schedules and screen-time accounting.',
      principles: [
        'Fail-closed channel isolation—unverified canonical IDs are rejected by default',
        'Anti-Bypass Guarantee: deleting all channels never resets the first-batch cooling-off exemption',
        'Active Bedtime Schedule + Foreground/Background Media3 Screen-Time Accumulator',
        'Zero Shorts, zero algorithmic Home tab, zero autoplay rabbit holes',
      ],
    },
    architecture: {
      overview:
        'Built natively in Kotlin with Jetpack Compose and Media3 ExoPlayer, backed by a local Room database that enforces canonical channel isolation, active bedtime windows, and continuous foreground/background playback time accumulation.',
      pipelineLabel:
        'Channel URI -> Canonical ID Check -> Room Policy + Bedtime -> Media3 Playback',
      nodes: [
        {
          id: 'input',
          stage: 'Channel / Video Request',
          detail:
            'User taps a video or requests a new channel addition in Compose UI.',
          runtime: 'Jetpack Compose',
        },
        {
          id: 'filter',
          stage: 'Canonical ID Isolation',
          detail:
            'Resolves canonical channel ID and rejects Shorts or unapproved channels fail-closed.',
          runtime: 'Fail-Closed Gate',
        },
        {
          id: 'reasoning',
          stage: 'Policy, Bedtime & Lock Engine',
          detail:
            'Verifies BCrypt-hashed Parent Master Password, bedtime schedule, and non-resettable 2h cooling-off state.',
          runtime: 'Room + BCrypt',
        },
        {
          id: 'intervention',
          stage: 'Metered Media3 Playback',
          detail:
            'Streams cleanly via Media3 while the foreground/background screen-time accumulator tracks true watch time.',
          runtime: 'Media3',
        },
      ],
      invariants: [
        'Parent Master Password is never stored in plaintext—hashed locally with salted BCrypt.',
        'Anti-Bypass Guarantee: clearing or deleting all channels never restores the initial first-batch cooling-off exemption.',
        'Foreground/Background Media3 Screen-Time Accumulator enforces daily limits and bedtime cutoffs even across audio-only background playback.',
      ],
    },
    security: {
      overview:
        'Designed for child safety without cloud accounts or telemetry—all whitelists, BCrypt Parent Master Password hashes, bedtime schedules, and cooling-off timestamps remain strictly on-device.',
      tradeoffs: [
        {
          title: 'Fail-Closed Canonical Channel Verification',
          decision:
            'Rejects any video whose canonical channel ID cannot be matched against the local Room whitelist, even if a handle or share link looks legitimate.',
          guarantee: 'Zero Whitelist Escape',
        },
        {
          title: 'BCrypt-Hashed Parent Master Password vs. Cloud Parental Accounts',
          decision:
            'Eliminates family account creation and server-side tracking by hashing the Parent Master Password on-device with salted BCrypt.',
          guarantee: 'Zero PII Collection',
        },
        {
          title: 'Anti-Bypass Cooling-Off Persistence',
          decision:
            'Persists the first-batch exemption flag independently of current channel count so deleting all channels cannot be used to bypass the 2-hour cooling-off lock.',
          guarantee: 'Tamper-Resistant Friction',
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
      'Calm, offline-first personal reflection companion with keystroke local autosave, side-by-side "Thought Evolution" diffs, Supabase migrations, 1-click zero-lock-in exports, and strict entry-by-entry opt-in AI boundaries.',
    tags: ['TypeScript', 'Offline-First', 'Supabase Migrations', 'Zero Lock-In'],
    links: [
      { label: 'Live App', href: 'https://qalbanion.vercel.app' },
      { label: 'GitHub', href: 'https://github.com/justcooking/Qalbanion' },
    ],
    impact: {
      problem:
        'Most journaling and wellness apps trap personal writing behind proprietary formats, gamified streak counters, and push-notification guilt loops that heighten anxiety when users miss a day.',
      humanOutcome:
        'Provides a quiet, instant-open space with Side-by-Side "Thought Evolution" diffs to see how reflections soften over time, paired with 1-Click Zero-Lock-In `.md` / `.txt` / `.json` data sovereignty export.',
      principles: [
        'Zero streak counters, zero missed-day badges, zero retention dark patterns',
        'Side-by-Side "Thought Evolution" diffs for calm revision history without clutter',
        '1-Click Zero-Lock-In `.md` / `.txt` / `.json` data sovereignty export',
        'Entry-by-entry opt-in AI: nothing is analyzed in the background',
      ],
    },
    architecture: {
      overview:
        'Local storage is the primary write path so typing stays synchronous and 60fps; structured Supabase migrations power optional quiet cloud sync while revision snapshots feed Side-by-Side "Thought Evolution" diffs.',
      pipelineLabel:
        'Keystroke -> Local Store + Diffs -> Consent Gate -> Supabase / Export',
      nodes: [
        {
          id: 'input',
          stage: 'Keystroke Capture',
          detail:
            'Writes directly to local storage and snapshots revisions for Side-by-Side "Thought Evolution" diffs.',
          runtime: 'Local-First',
        },
        {
          id: 'filter',
          stage: 'Zero-Background Boundary',
          detail:
            'Blocks automatic AI calls or sentiment scraping on saved entries.',
          runtime: 'Strict Opt-In',
        },
        {
          id: 'reasoning',
          stage: 'Opt-In Theme & Quiet Sync',
          detail:
            'Runs user-triggered theme extraction and schema-versioned Supabase migrations only on demand.',
          runtime: 'Supabase + Opt-In',
        },
        {
          id: 'intervention',
          stage: 'Sovereign Reflection UI',
          detail:
            'Renders calm diffs and 1-Click Zero-Lock-In `.md` / `.txt` / `.json` full-vault export.',
          runtime: 'Humane UI',
        },
      ],
      invariants: [
        'Unconsented entries never leave the device for AI inference.',
        'Every user can export their entire journal in `.md`, `.txt`, or `.json` in one click with zero vendor lock-in.',
        'Database schema changes ship through reproducible Supabase migrations without breaking offline-first clients.',
      ],
    },
    security: {
      overview:
        'Emotional reflections are among the most sensitive data a person writes; Qalbanion pairs explicit per-entry AI consent with full data portability.',
      tradeoffs: [
        {
          title: 'Entry-by-Entry Opt-In AI vs. Automatic Insights',
          decision:
            'Refuses background batch summarization across journals so users decide which individual reflections, if any, are ever processed.',
          guarantee: 'Explicit Consent Boundary',
        },
        {
          title: '1-Click `.md` / `.txt` / `.json` Data Sovereignty Export',
          decision:
            'Maintains lossless plain-text and JSON serializers alongside Supabase migrations so users always own an independent, human-readable copy of their history.',
          guarantee: 'Zero Vendor Lock-In',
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
      pipelineLabel:
        'Note Input -> Local Fuzzy Index -> RLS Edge Function -> Semantic Graph',
      nodes: [
        {
          id: 'input',
          stage: 'Rapid Capture',
          detail:
            'Captures raw idea snippets in React 19 with immediate optimistic UI.',
          runtime: 'React 19',
        },
        {
          id: 'filter',
          stage: 'Local Fuzzy Recall',
          detail:
            'Runs instant client-side lexical matching for zero-latency retrieval.',
          runtime: 'In-Memory',
        },
        {
          id: 'reasoning',
          stage: 'Edge Semantic Linking',
          detail:
            'Supabase Edge Function invokes Gemini to score conceptual neighbors.',
          runtime: 'Edge + Gemini',
        },
        {
          id: 'intervention',
          stage: 'Connected Vault UI',
          detail:
            'Illuminates related nodes and confidence scores inside the workspace.',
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
      pipelineLabel:
        'Edge Mutation -> Recursive Cycle Trigger -> Dagre Layout -> LCA Kinship UI',
      nodes: [
        {
          id: 'input',
          stage: 'Lineage Mutation',
          detail:
            'User links two family nodes or selects a pair to inspect kinship.',
          runtime: 'React Flow',
        },
        {
          id: 'filter',
          stage: 'Recursive Cycle Trigger',
          detail:
            'PostgreSQL BEFORE INSERT/UPDATE CTE walks ancestors to block loops.',
          runtime: 'PostgreSQL',
        },
        {
          id: 'reasoning',
          stage: 'LCA & Degree Solver',
          detail:
            'Computes shortest ancestor paths to derive canonical relationship degree.',
          runtime: 'TypeScript DAG',
        },
        {
          id: 'intervention',
          stage: 'Dagre Multigraph View',
          detail:
            'Renders crisp generational ranks and highlights the connecting path.',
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
      pipelineLabel:
        'Caption Track -> Arabic Tokenizer -> Morphology Lookup -> IndexedDB FSRS',
      nodes: [
        {
          id: 'input',
          stage: 'Caption Stream',
          detail:
            'Intercepts active YouTube subtitle cues inside the MV3 content script.',
          runtime: 'WXT MV3',
        },
        {
          id: 'filter',
          stage: 'RTL Token Boundary',
          detail:
            'Segments Arabic surface forms while preserving diacritics and punctuation.',
          runtime: 'Local Parser',
        },
        {
          id: 'reasoning',
          stage: 'Morphology & FSRS Engine',
          detail:
            'Resolves root, lemma, and POS, then calculates optimal next review interval.',
          runtime: 'ts-fsrs',
        },
        {
          id: 'intervention',
          stage: 'Shadow DOM Overlay',
          detail:
            'Renders interactive chips and saves cards straight to IndexedDB.',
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

export const MORE_SHIPPED_SYSTEMS: readonly ArchiveSystem[] = [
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
