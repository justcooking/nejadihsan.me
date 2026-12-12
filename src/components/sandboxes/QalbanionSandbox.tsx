import { Check, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { easeOutExpo, snappySpring } from '../../config/motion';
import { usePreferences } from '../../context/PreferencesContext';
import { cn } from '../../lib/utils';

function inferQuietTheme(text: string): string {
  const normalized = text.toLowerCase();
  if (/(grateful|thank|blessed|peace|calm|quiet)/.test(normalized)) {
    return 'Gratitude & Stillness';
  }
  if (/(tired|heavy|overwhelm|anxious|stress|hard)/.test(normalized)) {
    return 'Gentle Recovery';
  }
  if (/(learn|build|focus|clarity|plan|grow)/.test(normalized)) {
    return 'Intentional Focus';
  }
  return 'Quiet Reflection';
}

export function QalbanionSandbox() {
  const { calmMode } = usePreferences();
  const [entry, setEntry] = useState<string>(
    'Stepped away from the feed after evening tea—felt calmer letting the day end quietly.'
  );
  const [extractedTheme, setExtractedTheme] = useState<string | null>(null);

  const handleEntryChange = (next: string) => {
    setEntry(next);
    if (extractedTheme !== null) {
      setExtractedTheme(null);
    }
  };

  const handleExtractTheme = () => {
    if (!entry.trim()) return;
    setExtractedTheme(inferQuietTheme(entry));
  };

  return (
    <div className="mt-5 flex flex-1 flex-col justify-between gap-3 rounded-2xl border border-hairline bg-canvas/75 p-4">
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <label
            htmlFor="qalbanion-reflection"
            className="font-mono text-[10px] uppercase tracking-wider text-muted"
          >
            Private Reflection Scratchpad
          </label>
          <span className="inline-flex items-center gap-1 font-mono text-[10px] text-accent">
            <Check className="h-3 w-3" aria-hidden="true" />
            <span>Saved</span>
          </span>
        </div>

        <textarea
          id="qalbanion-reflection"
          rows={2}
          value={entry}
          onChange={(event) => handleEntryChange(event.target.value)}
          placeholder="Write a quiet thought..."
          className="w-full resize-none rounded-xl border border-hairline bg-surface px-3 py-2 text-xs leading-relaxed text-ink placeholder:text-muted focus:border-accent/60 focus:outline-none"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-hairline pt-2.5">
        <span className="font-mono text-[10px] text-muted">
          Keystroke Autosaved Locally • 0 Streaks / 0 Guilt
        </span>

        {extractedTheme ? (
          <motion.span
            initial={calmMode ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={
              calmMode
                ? { duration: 0.08, ease: 'easeOut' }
                : { duration: 0.16, ease: easeOutExpo }
            }
            className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent-soft px-2.5 py-1 font-mono text-[10px] font-medium text-accent"
          >
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            <span>{extractedTheme}</span>
          </motion.span>
        ) : (
          <motion.button
            type="button"
            onClick={handleExtractTheme}
            disabled={!entry.trim()}
            whileTap={calmMode ? undefined : { scale: 0.96 }}
            transition={snappySpring}
            className={cn(
              'inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-hairline bg-surface px-2.5 py-1 font-mono text-[10px] text-ink hover:border-accent/60 hover:text-accent disabled:opacity-50'
            )}
          >
            <Sparkles className="h-3 w-3 text-accent" aria-hidden="true" />
            <span>Extract Theme</span>
          </motion.button>
        )}
      </div>
    </div>
  );
}
