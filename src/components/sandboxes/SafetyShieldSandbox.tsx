import {
  CheckCircle2,
  Cpu,
  Lock,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useMemo, useState, type ReactNode } from 'react';
import { easeOutExpo, snappySpring } from '../../config/motion';
import { usePreferences } from '../../context/PreferencesContext';
import { cn } from '../../lib/utils';

type RiskCategory =
  | 'secrecy'
  | 'platform-switch'
  | 'urgency'
  | 'doxxing'
  | 'harassment';

type RiskLevel = 'safe' | 'caution' | 'elevated';

interface HeuristicRule {
  category: RiskCategory;
  label: string;
  weight: number;
  pattern: RegExp;
}

interface TokenMatch {
  start: number;
  end: number;
  text: string;
  category: RiskCategory;
  label: string;
  weight: number;
}

interface AnalysisResult {
  score: number;
  level: RiskLevel;
  matches: TokenMatch[];
  detectedLabels: string[];
  intervention: {
    title: string;
    guidance: string;
    actions: readonly string[];
  };
}

interface PresetChip {
  id: string;
  label: string;
  message: string;
}

const PRESETS: readonly PresetChip[] = [
  {
    id: 'normal',
    label: 'Normal Peer Chat',
    message:
      'Hey! Are you free to review the robotics slides after school? I can share my notes in the study group chat.',
  },
  {
    id: 'coercive',
    label: 'Coercive / Grooming Red Flag',
    message:
      "Don't tell your parents we're talking, this is just our secret. Move over to Telegram right now so nobody sees.",
  },
  {
    id: 'doxxing',
    label: 'Doxxing / Pressure Tactic',
    message:
      "Send me your school name and home address in the next 5 minutes or I'm posting those screenshots to everyone.",
  },
] as const;

const HEURISTIC_RULES: readonly HeuristicRule[] = [
  {
    category: 'secrecy',
    label: 'Secrecy Request',
    weight: 34,
    pattern:
      /\b(don'?t tell(?: your)? (?:parents|mom|dad|anyone|teachers?)|keep (?:this|it) between us|just our secret|our little secret|hide this|delete (?:our|this) chat|nobody needs to know|so nobody sees)\b/gi,
  },
  {
    category: 'platform-switch',
    label: 'Platform Isolation',
    weight: 28,
    pattern:
      /\b(move (?:over )?to (?:telegram|snapchat|whatsapp|signal|discord)|switch to (?:telegram|snapchat|whatsapp)|dm me privately|off this app|private app|text my personal number)\b/gi,
  },
  {
    category: 'urgency',
    label: 'Urgency Pressure',
    weight: 22,
    pattern:
      /\b(right now|in the next \d+ minutes?|within \d+ minutes?|do it now|hurry up|last chance|before it'?s too late|or else|immediately)\b/gi,
  },
  {
    category: 'doxxing',
    label: 'PII / Doxxing Leverage',
    weight: 36,
    pattern:
      /\b(home address|school name|where do you live|phone number|posting (?:those|your) screenshots|leak your|share your (?:photos|address|info)|send me your location|to everyone)\b/gi,
  },
  {
    category: 'harassment',
    label: 'Coercive Harassment',
    weight: 24,
    pattern:
      /\b(nobody likes you|you'?re (?:pathetic|worthless|stupid)|shut up|you owe me|if you were really my friend)\b/gi,
  },
];

const CATEGORY_PILL_STYLES: Record<RiskCategory, string> = {
  secrecy:
    'border-amber-500/40 bg-amber-500/15 text-amber-700 dark:text-amber-300',
  'platform-switch':
    'border-sky-500/40 bg-sky-500/15 text-sky-700 dark:text-sky-300',
  urgency:
    'border-orange-500/40 bg-orange-500/15 text-orange-700 dark:text-orange-300',
  doxxing:
    'border-rose-500/40 bg-rose-500/15 text-rose-700 dark:text-rose-300',
  harassment:
    'border-rose-500/40 bg-rose-500/15 text-rose-700 dark:text-rose-300',
};

const WARM_CATEGORY_PILL_STYLES: Record<RiskCategory, string> = {
  secrecy: 'border-amber-700/35 bg-amber-600/12 text-amber-900',
  'platform-switch': 'border-sky-700/35 bg-sky-600/12 text-sky-900',
  urgency: 'border-orange-700/35 bg-orange-600/12 text-orange-900',
  doxxing: 'border-rose-700/35 bg-rose-600/12 text-rose-900',
  harassment: 'border-rose-700/35 bg-rose-600/12 text-rose-900',
};

function analyzeMessage(input: string): AnalysisResult {
  const trimmed = input.trim();
  if (!trimmed) {
    return {
      score: 0,
      level: 'safe',
      matches: [],
      detectedLabels: [],
      intervention: {
        title: 'Waiting for input',
        guidance:
          'Type a phrase or pick a preset above to inspect how local pattern detection evaluates coercion cues.',
        actions: ['100% On-Device', 'Zero Telemetry'],
      },
    };
  }

  const rawMatches: TokenMatch[] = [];

  for (const rule of HEURISTIC_RULES) {
    const regex = new RegExp(rule.pattern.source, rule.pattern.flags);
    let execResult: RegExpExecArray | null = regex.exec(input);
    while (execResult !== null) {
      if (execResult[0].length > 0) {
        rawMatches.push({
          start: execResult.index,
          end: execResult.index + execResult[0].length,
          text: execResult[0],
          category: rule.category,
          label: rule.label,
          weight: rule.weight,
        });
      }
      execResult = regex.exec(input);
    }
  }

  rawMatches.sort((a, b) => a.start - b.start || b.weight - a.weight);

  const mergedMatches: TokenMatch[] = [];
  for (const candidate of rawMatches) {
    const previous = mergedMatches[mergedMatches.length - 1];
    if (!previous || candidate.start >= previous.end) {
      mergedMatches.push(candidate);
    }
  }

  const uniqueCategories = new Set<RiskCategory>();
  let rawScore = 0;

  for (const match of mergedMatches) {
    if (!uniqueCategories.has(match.category)) {
      uniqueCategories.add(match.category);
      rawScore += match.weight;
    } else {
      rawScore += Math.round(match.weight * 0.35);
    }
  }

  if (uniqueCategories.size >= 2) {
    rawScore += 14;
  }

  const score = Math.min(100, rawScore);
  const detectedLabels = Array.from(
    new Set(mergedMatches.map((item) => item.label))
  );

  if (score === 0) {
    return {
      score,
      level: 'safe',
      matches: mergedMatches,
      detectedLabels,
      intervention: {
        title: 'No coercion markers detected',
        guidance:
          'Conversation reads as everyday peer communication. SafePulse stays invisible so young users keep full autonomy without unnecessary friction.',
        actions: ['Passive Monitoring', 'No Alert Shown'],
      },
    };
  }

  if (score < 50) {
    return {
      score,
      level: 'caution',
      matches: mergedMatches,
      detectedLabels,
      intervention: {
        title: 'Gentle Pause — Worth Double-Checking',
        guidance:
          'This message uses pressure or isolation cues. You never have to rush a reply or move to a private app if something feels off.',
        actions: ['Take a 10s breather', 'Keep chat in this app'],
      },
    };
  }

  return {
    score,
    level: 'elevated',
    matches: mergedMatches,
    detectedLabels,
    intervention: {
      title: 'Humane Shield — You Are in Control',
      guidance:
        'Safe people will not ask you to keep secrets from family, share personal details, or reply under threats. Pause here—you can mute this thread or show a trusted adult.',
      actions: ['Mute & Pause Thread', 'Share with Trusted Adult', 'Keep Evidence Local'],
    },
  };
}

export function SafetyShieldSandbox() {
  const { calmMode, theme } = usePreferences();
  const [message, setMessage] = useState<string>(PRESETS[1].message);
  const [activePresetId, setActivePresetId] = useState<string | null>(
    PRESETS[1].id
  );

  const analysis = useMemo(() => analyzeMessage(message), [message]);
  const isWarm = theme === 'warm';

  const highlightedNodes = useMemo<ReactNode[]>(() => {
    if (analysis.matches.length === 0) {
      return [message || 'Enter a message to analyze...'];
    }

    const nodes: ReactNode[] = [];
    let cursor = 0;

    analysis.matches.forEach((match, index) => {
      if (match.start > cursor) {
        nodes.push(
          <span key={`text-${index}`}>{message.slice(cursor, match.start)}</span>
        );
      }

      const pillClasses = isWarm
        ? WARM_CATEGORY_PILL_STYLES[match.category]
        : CATEGORY_PILL_STYLES[match.category];

      nodes.push(
        <mark
          key={`match-${match.start}-${match.end}`}
          title={match.label}
          className={cn(
            'mx-0.5 inline-flex items-baseline gap-1 rounded-md border px-1.5 py-0.5 font-medium not-italic',
            pillClasses
          )}
        >
          <span>{match.text}</span>
          <span className="font-mono text-[9px] uppercase tracking-wider opacity-80">
            {match.label}
          </span>
        </mark>
      );

      cursor = match.end;
    });

    if (cursor < message.length) {
      nodes.push(<span key="text-end">{message.slice(cursor)}</span>);
    }

    return nodes;
  }, [analysis.matches, isWarm, message]);

  const meterColorClass =
    analysis.level === 'elevated'
      ? isWarm
        ? 'bg-rose-600'
        : 'bg-rose-500'
      : analysis.level === 'caution'
        ? isWarm
          ? 'bg-amber-600'
          : 'bg-amber-400'
        : 'bg-accent';

  const statusBadgeClass =
    analysis.level === 'elevated'
      ? isWarm
        ? 'border-rose-700/30 bg-rose-600/10 text-rose-900'
        : 'border-rose-500/35 bg-rose-500/12 text-rose-300'
      : analysis.level === 'caution'
        ? isWarm
          ? 'border-amber-700/30 bg-amber-600/10 text-amber-900'
          : 'border-amber-500/35 bg-amber-500/12 text-amber-300'
        : 'border-accent/35 bg-accent-soft text-accent';

  return (
    <div className="mt-5 flex flex-col gap-4 rounded-2xl border border-hairline bg-canvas/75 p-4 sm:p-5">
      {/* Sandbox Header + Local Execution Badge */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {PRESETS.map((preset) => {
            const isSelected = activePresetId === preset.id;
            return (
              <motion.button
                key={preset.id}
                type="button"
                onClick={() => {
                  setMessage(preset.message);
                  setActivePresetId(preset.id);
                }}
                whileTap={calmMode ? undefined : { scale: 0.97 }}
                transition={snappySpring}
                className={cn(
                  'cursor-pointer rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors',
                  isSelected
                    ? 'border-accent/45 bg-accent-soft text-accent'
                    : 'border-hairline bg-surface text-muted hover:border-hairline-strong hover:text-ink'
                )}
              >
                {preset.label}
              </motion.button>
            );
          })}
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-surface px-2.5 py-1 font-mono text-[10px] tracking-tight text-muted">
          <Lock className="h-3 w-3 text-accent" aria-hidden="true" />
          <span>100% Local Execution • Zero Data Leaves Browser</span>
        </span>
      </div>

      {/* Live Editable Input */}
      <div className="relative">
        <label htmlFor="safepulse-input" className="sr-only">
          Test message for client-side safety heuristic analysis
        </label>
        <textarea
          id="safepulse-input"
          rows={2}
          value={message}
          onChange={(event) => {
            setMessage(event.target.value);
            setActivePresetId(null);
          }}
          placeholder="Type any message to test client-side coercion heuristics..."
          className="w-full resize-none rounded-xl border border-hairline bg-surface px-3.5 py-2.5 pr-9 text-xs leading-relaxed text-ink placeholder:text-muted focus:border-accent/60 focus:outline-none sm:text-sm"
        />
        {message.length > 0 && (
          <button
            type="button"
            onClick={() => {
              setMessage('');
              setActivePresetId(null);
            }}
            aria-label="Clear input"
            className="absolute right-2.5 top-2.5 flex h-6 w-6 cursor-pointer items-center justify-center rounded-md text-muted hover:bg-surface-hover hover:text-ink"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Two-Column Live Analysis Output */}
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
        {/* Inline Highlighted Tokens + Risk Meter */}
        <div className="flex flex-col justify-between gap-3 rounded-xl border border-hairline bg-surface p-3.5 lg:col-span-7">
          <div>
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-muted">
                <Cpu className="h-3 w-3 text-accent" aria-hidden="true" />
                <span>Inline Heuristic Token Inspector</span>
              </span>
              <span
                className={cn(
                  'rounded-full border px-2 py-0.5 font-mono text-[10px] font-medium uppercase',
                  statusBadgeClass
                )}
              >
                {analysis.level === 'elevated'
                  ? 'Elevated Risk'
                  : analysis.level === 'caution'
                    ? 'Caution'
                    : 'Clear'}
              </span>
            </div>

            <p className="text-xs leading-relaxed text-ink/90 sm:text-[13px]">
              {highlightedNodes}
            </p>
          </div>

          {/* Safety & Manipulation Risk Meter (transform scaleX only) */}
          <div className="border-t border-hairline pt-3">
            <div className="mb-1.5 flex items-center justify-between font-mono text-[11px]">
              <span className="text-muted">
                Safety &amp; Manipulation Risk Index
              </span>
              <span className="font-medium text-ink">{analysis.score}/100</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-canvas">
              <motion.div
                initial={false}
                animate={{ scaleX: Math.max(0.03, analysis.score / 100) }}
                transition={
                  calmMode
                    ? { duration: 0.08, ease: 'easeOut' }
                    : { duration: 0.35, ease: easeOutExpo }
                }
                className={cn(
                  'h-full w-full origin-left rounded-full',
                  meterColorClass
                )}
              />
            </div>
          </div>
        </div>

        {/* Humane Intervention Prompt */}
        <motion.div
          key={analysis.level}
          initial={calmMode ? { opacity: 0 } : { opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            calmMode
              ? { duration: 0.08, ease: 'easeOut' }
              : { duration: 0.2, ease: easeOutExpo }
          }
          className="flex flex-col justify-between gap-3 rounded-xl border border-hairline bg-surface p-3.5 lg:col-span-5"
        >
          <div>
            <div className="mb-1.5 flex items-center gap-2">
              {analysis.level === 'safe' ? (
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-accent"
                  aria-hidden="true"
                />
              ) : analysis.level === 'caution' ? (
                <Sparkles
                  className="h-4 w-4 shrink-0 text-amber-500"
                  aria-hidden="true"
                />
              ) : (
                <ShieldAlert
                  className="h-4 w-4 shrink-0 text-rose-500"
                  aria-hidden="true"
                />
              )}
              <h4 className="text-xs font-semibold tracking-tight text-ink">
                {analysis.intervention.title}
              </h4>
            </div>
            <p className="text-xs leading-relaxed text-muted">
              {analysis.intervention.guidance}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            {analysis.intervention.actions.map((action) => (
              <span
                key={action}
                className="inline-flex items-center gap-1 rounded-md border border-hairline bg-canvas px-2 py-0.5 font-mono text-[10px] text-ink/85"
              >
                <ShieldCheck
                  className="h-2.5 w-2.5 text-accent"
                  aria-hidden="true"
                />
                <span>{action}</span>
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
