import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { motion } from 'motion/react';
import { useCallback, useState } from 'react';
import { snappySpring } from '../../config/motion';
import {
  CONTACT_EMAIL,
  GITHUB_PROFILE_URL,
  GMAIL_COMPOSE_URL,
} from '../../config/site';
import { usePreferences } from '../../context/PreferencesContext';
import { useIsMacPlatform } from '../../hooks/useDeviceCapabilities';
import { cn } from '../../lib/utils';
import { GitHubIcon } from '../ui/GitHubIcon';
import { useToast } from '../ui/ToastProvider';

export function TelemetryFooter() {
  const { calmMode, theme } = usePreferences();
  const { showToast } = useToast();
  const isMac = useIsMacPlatform();
  const [copied, setCopied] = useState<boolean>(false);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      showToast('Copied email to clipboard');
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${CONTACT_EMAIL}`;
    }
  }, [showToast]);

  return (
    <footer
      id="telemetry"
      className="mt-auto border-t border-hairline bg-surface/60"
    >
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-4 px-6 py-6 font-mono text-[11px] tabular-nums text-muted">
        {/* Top Row: Status Telemetry + Contact Actions */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="inline-flex items-center gap-2 text-ink">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-accent"
              />
              <span>Zero Third-Party Trackers</span>
            </span>

            <span aria-hidden="true" className="text-hairline-strong">
              |
            </span>

            <span>
              Calm Mode:{' '}
              <strong className="font-medium text-ink">
                {calmMode ? 'PROTECTED' : '60FPS'}
              </strong>
            </span>

            <span aria-hidden="true" className="text-hairline-strong">
              |
            </span>

            <span>
              Theme:{' '}
              <strong className="font-medium text-ink">
                {theme === 'dark' ? 'Cinema-Dark' : 'Warm Parchment'}
              </strong>
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex items-center gap-1">
              <motion.button
                type="button"
                onClick={() => void handleCopyEmail()}
                whileTap={calmMode ? undefined : { scale: 0.96 }}
                transition={snappySpring}
                className={cn(
                  'inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
                  copied
                    ? 'border-[var(--accent-border)] bg-accent-soft text-accent'
                    : 'border-hairline bg-canvas text-ink hover:border-[var(--accent-border)] hover:text-accent'
                )}
              >
                {copied ? (
                  <Check className="h-3 w-3" aria-hidden="true" />
                ) : (
                  <Copy className="h-3 w-3 text-muted" aria-hidden="true" />
                )}
                <span>{copied ? 'Copied Email' : 'Copy Email'}</span>
                <kbd className="rounded border border-hairline bg-surface px-1 py-0.5 text-[9px] leading-none text-muted">
                  C
                </kbd>
              </motion.button>

              <a
                href={GMAIL_COMPOSE_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Compose email to ${CONTACT_EMAIL} in Gmail`}
                title={`Contact via Gmail (${CONTACT_EMAIL})`}
                className="flex h-7 w-7 items-center justify-center rounded-full border border-hairline bg-canvas text-muted hover:border-hairline-strong hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <a
              href={GITHUB_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-canvas px-2.5 py-1 hover:border-hairline-strong hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
          </div>
        </div>

        {/* Bottom Row: Subtle Global Shortcut Keycap Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline/70 pt-3 text-[10px] text-muted">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <span className="inline-flex items-center gap-1.5">
              <kbd className="rounded border border-hairline bg-canvas px-1.5 py-0.5 text-[9px] text-ink/85">
                T
              </kbd>
              <span>Theme</span>
            </span>
            <span aria-hidden="true" className="text-hairline-strong">
              &middot;
            </span>
            <span className="inline-flex items-center gap-1.5">
              <kbd className="rounded border border-hairline bg-canvas px-1.5 py-0.5 text-[9px] text-ink/85">
                M
              </kbd>
              <span>Calm</span>
            </span>
            <span aria-hidden="true" className="text-hairline-strong">
              &middot;
            </span>
            <span className="inline-flex items-center gap-1.5">
              <kbd className="rounded border border-hairline bg-canvas px-1.5 py-0.5 text-[9px] text-ink/85">
                C
              </kbd>
              <span>Copy Email</span>
            </span>
            <span aria-hidden="true" className="text-hairline-strong">
              &middot;
            </span>
            <span className="inline-flex items-center gap-1.5">
              <kbd className="rounded border border-hairline bg-canvas px-1.5 py-0.5 text-[9px] text-ink/85">
                {isMac ? '⌘K' : 'Ctrl K'}
              </kbd>
              <span>Menu</span>
            </span>
          </div>

          <span className="text-muted/80">{CONTACT_EMAIL}</span>
        </div>
      </div>
    </footer>
  );
}
