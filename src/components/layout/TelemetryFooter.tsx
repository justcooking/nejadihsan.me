import { Mail } from 'lucide-react';
import { usePreferences } from '../../context/PreferencesContext';
import { GitHubIcon } from '../ui/GitHubIcon';

export function TelemetryFooter() {
  const { calmMode, theme } = usePreferences();

  return (
    <footer
      id="telemetry"
      className="mt-auto border-t border-hairline bg-surface/60"
    >
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-4 px-6 py-6 font-mono text-[11px] text-muted sm:flex-row sm:items-center sm:justify-between">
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
              {calmMode ? 'ACTIVE' : 'OFF'}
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

        <div className="flex flex-wrap items-center gap-4">
          <span className="hidden md:inline-flex items-center gap-1.5">
            <kbd className="rounded border border-hairline bg-canvas px-1.5 py-0.5 text-[10px] text-ink">
              Cmd+K
            </kbd>
            <span>Command Palette</span>
          </span>

          <div className="flex items-center gap-3">
            <a
              href="https://github.com/nejadihsan"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-ink transition-colors"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
            <a
              href="mailto:hello@nejadihsan.me"
              className="inline-flex items-center gap-1.5 hover:text-ink transition-colors"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Email</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
