import {
  Clock,
  Lock,
  Plus,
  RotateCcw,
  ShieldCheck,
  Slash,
  UserCheck,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { easeOutExpo, snappySpring } from '../../config/motion';
import { usePreferences } from '../../context/PreferencesContext';
import { cn } from '../../lib/utils';

type ViewerMode = 'adult' | 'child';

const COOLING_OFF_SECONDS = 2 * 60 * 60;

function formatCountdown(totalSeconds: number): string {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return [hours, minutes, seconds]
    .map((unit) => String(unit).padStart(2, '0'))
    .join(':');
}

export function SelectTubeSandbox() {
  const { calmMode } = usePreferences();
  const [mode, setMode] = useState<ViewerMode>('adult');
  const [coolingSeconds, setCoolingSeconds] = useState<number | null>(null);

  useEffect(() => {
    if (coolingSeconds === null || coolingSeconds <= 0) return;
    if (calmMode) return;

    const timer = window.setInterval(() => {
      setCoolingSeconds((prev) => (prev !== null && prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [coolingSeconds, calmMode]);

  const isCoolingActive = coolingSeconds !== null && coolingSeconds > 0;

  return (
    <div className="mt-5 flex flex-col gap-3.5 rounded-2xl border border-hairline bg-canvas/75 p-4">
      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-3">
        <div
          role="tablist"
          aria-label="Select Tube viewer mode"
          className="inline-flex items-center rounded-full border border-hairline bg-surface p-0.5"
        >
          {(['adult', 'child'] as const).map((tab) => {
            const isActive = mode === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setMode(tab)}
                className={cn(
                  'relative cursor-pointer rounded-full px-3 py-1 font-mono text-[11px] transition-colors',
                  isActive ? 'text-ink font-medium' : 'text-muted hover:text-ink'
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId={calmMode ? undefined : 'select-tube-mode-pill'}
                    aria-hidden="true"
                    transition={
                      calmMode
                        ? { duration: 0.08, ease: 'easeOut' }
                        : snappySpring
                    }
                    className="absolute inset-0 z-0 rounded-full border border-hairline-strong bg-canvas"
                  />
                )}
                <span className="relative z-10">
                  {tab === 'adult' ? 'Adult Mode' : 'Child Mode'}
                </span>
              </button>
            );
          })}
        </div>

        <span className="font-mono text-[10px] text-muted">
          {mode === 'adult'
            ? 'Anti-Impulse Friction Active'
            : 'Strict Whitelist Sandbox'}
        </span>
      </div>

      {/* Mode Content */}
      <motion.div
        key={mode}
        initial={calmMode ? { opacity: 0 } : { opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={
          calmMode
            ? { duration: 0.08, ease: 'easeOut' }
            : { duration: 0.18, ease: easeOutExpo }
        }
        className="flex flex-col gap-3"
      >
        {mode === 'adult' ? (
          <div className="flex flex-col justify-between gap-3 rounded-xl border border-hairline bg-surface p-3.5 sm:flex-row sm:items-center">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <UserCheck
                  className="h-3.5 w-3.5 text-accent"
                  aria-hidden="true"
                />
                <span className="text-xs font-medium text-ink">
                  Curated Subscriptions Only
                </span>
              </div>
              <p className="text-xs leading-relaxed text-muted">
                Adding a new channel queues a 2-hour cooling-off delay to stop
                impulse rabbit holes.
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              {!isCoolingActive ? (
                <motion.button
                  type="button"
                  onClick={() => setCoolingSeconds(COOLING_OFF_SECONDS)}
                  whileTap={calmMode ? undefined : { scale: 0.96 }}
                  transition={snappySpring}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--accent-border)] bg-accent-soft px-3 py-1.5 font-mono text-[11px] font-medium text-accent hover:border-accent"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Add Channel</span>
                </motion.button>
              ) : (
                <div className="flex items-center gap-1.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--warn-border)] bg-[var(--warn-soft)] px-3 py-1.5 font-mono text-[11px] font-medium tabular-nums text-[var(--warn-ink)]">
                    <Clock className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>
                      2h Cooling-Off Lock &middot;{' '}
                      {formatCountdown(coolingSeconds)}
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setCoolingSeconds(null)}
                    aria-label="Reset cooling-off lock demo"
                    className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-hairline bg-canvas text-muted hover:text-ink"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            <div className="flex items-start gap-2.5 rounded-xl border border-[var(--accent-border)] bg-accent-soft p-3">
              <Lock
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent"
                aria-hidden="true"
              />
              <div>
                <p className="font-mono text-[11px] font-medium text-ink">
                  BCrypt Parent Lock
                </p>
                <p className="mt-0.5 text-[11px] leading-snug text-muted">
                  Salted password hash guards all profile &amp; channel edits.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5 rounded-xl border border-[var(--accent-border)] bg-accent-soft p-3">
              <Slash
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent"
                aria-hidden="true"
              />
              <div>
                <p className="font-mono text-[11px] font-medium text-ink">
                  Shorts Blocker
                </p>
                <p className="mt-0.5 text-[11px] leading-snug text-muted">
                  Vertical algorithmic feeds stripped at parser level.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5 rounded-xl border border-[var(--accent-border)] bg-accent-soft p-3">
              <ShieldCheck
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent"
                aria-hidden="true"
              />
              <div>
                <p className="font-mono text-[11px] font-medium text-ink">
                  Fail-Closed Isolation
                </p>
                <p className="mt-0.5 text-[11px] leading-snug text-muted">
                  Unverified canonical channel IDs rejected by default.
                </p>
              </div>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
