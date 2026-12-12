import { BookOpen, Play, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { easeOutExpo, snappySpring } from '../../config/motion';
import { usePreferences } from '../../context/PreferencesContext';
import { cn } from '../../lib/utils';

interface ArabicToken {
  id: string;
  surface: string;
  gloss: string;
  root: string;
  lemma: string;
  pos: string;
  fsrsInterval: string;
}

const SUBTITLE_TOKENS: readonly ArabicToken[] = [
  {
    id: 'yataallam',
    surface: 'يَتَعَلَّمُ',
    gloss: 'learns',
    root: 'ع-ل-م',
    lemma: 'تَعَلَّمَ',
    pos: 'Verb · Form V',
    fsrsInterval: '4d',
  },
  {
    id: 'talib',
    surface: 'الطَّالِبُ',
    gloss: 'the student',
    root: 'ط-ل-ب',
    lemma: 'طَالِب',
    pos: 'Noun · Masc.',
    fsrsInterval: '6d',
  },
  {
    id: 'lugha',
    surface: 'اللُّغَةَ',
    gloss: 'the language',
    root: 'ل-غ-و',
    lemma: 'لُغَة',
    pos: 'Noun · Fem.',
    fsrsInterval: '4d',
  },
  {
    id: 'shaghaf',
    surface: 'بِشَغَفٍ',
    gloss: 'with passion',
    root: 'ش-غ-ف',
    lemma: 'شَغَف',
    pos: 'Prep. + Noun',
    fsrsInterval: '2d',
  },
] as const;

export function CapturabicSandbox() {
  const { calmMode } = usePreferences();
  const [selectedId, setSelectedId] = useState<string>(SUBTITLE_TOKENS[0].id);

  const selectedToken =
    SUBTITLE_TOKENS.find((token) => token.id === selectedId) ??
    SUBTITLE_TOKENS[0];

  return (
    <div className="mt-5 flex flex-col gap-3.5 rounded-2xl border border-hairline bg-canvas/75 p-4 sm:p-5">
      {/* Simulated YouTube Player Subtitle Bar */}
      <div className="flex flex-col gap-3 rounded-xl border border-hairline bg-surface p-3.5">
        <div className="flex items-center justify-between gap-2 font-mono text-[10px] text-muted">
          <span className="inline-flex items-center gap-1.5">
            <Play className="h-3 w-3 text-accent" aria-hidden="true" />
            <span>YouTube Caption Overlay · 04:18 / 12:40</span>
          </span>
          <span>Click any Arabic token to inspect</span>
        </div>

        {/* RTL Interactive Arabic Subtitle Row */}
        <div
          dir="rtl"
          className="flex flex-wrap items-center justify-center gap-2 py-1"
        >
          {SUBTITLE_TOKENS.map((token) => {
            const isSelected = token.id === selectedId;
            return (
              <motion.button
                key={token.id}
                type="button"
                onClick={() => setSelectedId(token.id)}
                whileTap={calmMode ? undefined : { scale: 0.96 }}
                transition={snappySpring}
                className={cn(
                  'cursor-pointer rounded-lg border px-3 py-1.5 text-lg font-medium tracking-normal transition-colors sm:text-xl',
                  isSelected
                    ? 'border-accent/55 bg-accent-soft text-accent'
                    : 'border-hairline bg-canvas text-ink hover:border-hairline-strong'
                )}
              >
                {token.surface}
              </motion.button>
            );
          })}
        </div>

        <p className="text-center text-xs text-muted">
          “The student learns the language with passion.”
        </p>
      </div>

      {/* Crisp Morphological + FSRS Chip */}
      <motion.div
        key={selectedToken.id}
        initial={calmMode ? { opacity: 0 } : { opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={
          calmMode
            ? { duration: 0.08, ease: 'easeOut' }
            : { duration: 0.16, ease: easeOutExpo }
        }
        className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-accent/35 bg-surface px-4 py-3"
      >
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-ink">
            <BookOpen className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <span dir="rtl" className="text-sm">
              {selectedToken.surface}
            </span>
            <span className="text-muted">({selectedToken.gloss})</span>
          </span>

          <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10px]">
            <span className="rounded-md border border-hairline bg-canvas px-2 py-0.5 text-ink">
              Root: <strong className="font-medium text-accent">{selectedToken.root}</strong>
            </span>
            <span className="rounded-md border border-hairline bg-canvas px-2 py-0.5 text-ink">
              Lemma: <strong className="font-medium">{selectedToken.lemma}</strong>
            </span>
            <span className="rounded-md border border-hairline bg-canvas px-2 py-0.5 text-muted">
              POS: {selectedToken.pos}
            </span>
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent-soft px-2.5 py-1 font-mono text-[10px] font-medium text-accent">
          <Sparkles className="h-3 w-3" aria-hidden="true" />
          <span>FSRS Next Interval: {selectedToken.fsrsInterval}</span>
        </span>
      </motion.div>
    </div>
  );
}
