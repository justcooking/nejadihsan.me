import { Command } from 'cmdk';
import {
  ArrowUpRight,
  Check,
  Compass,
  Copy,
  Layers,
  Mail,
  Moon,
  ShieldCheck,
  Sun,
  Terminal,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useCallback, useEffect, useState } from 'react';
import { calmTransition, easeOutExpo } from '../../config/motion';
import { usePreferences } from '../../context/PreferencesContext';
import { cn } from '../../lib/utils';
import { useSmoothScroll } from '../providers/SmoothScrollProvider';
import { GitHubIcon } from './GitHubIcon';

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const CONTACT_EMAIL = 'hello@nejadihsan.me';
const GITHUB_URL = 'https://github.com/nejadihsan';

export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const { theme, setTheme, calmMode, toggleCalmMode } = usePreferences();
  const { scrollTo } = useSmoothScroll();
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        onOpenChange(!open);
      } else if (event.key === 'Escape' && open) {
        onOpenChange(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onOpenChange]);

  const handleNavigate = useCallback(
    (target: string) => {
      onOpenChange(false);
      scrollTo(target);
    },
    [onOpenChange, scrollTo]
  );

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      window.location.href = `mailto:${CONTACT_EMAIL}`;
    }
  }, []);

  const handleOpenGitHub = useCallback(() => {
    onOpenChange(false);
    window.open(GITHUB_URL, '_blank', 'noopener,noreferrer');
  }, [onOpenChange]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center pt-[16vh] px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={calmMode ? calmTransition : { duration: 0.16 }}
            onClick={() => onOpenChange(false)}
            className="fixed inset-0 bg-[var(--backdrop-scrim)] backdrop-blur-xs"
          />

          <motion.div
            initial={
              calmMode
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.98, y: -8 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              calmMode
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.98, y: -6 }
            }
            transition={
              calmMode
                ? calmTransition
                : { duration: 0.2, ease: easeOutExpo }
            }
            className={cn(
              'relative z-10 w-full max-w-lg overflow-hidden rounded-2xl',
              'border border-hairline bg-surface shadow-[0_24px_64px_rgba(0,0,0,0.35)]'
            )}
          >
            <Command label="Portfolio command menu" className="w-full">
              <div className="flex items-center border-b border-hairline px-4">
                <Terminal className="mr-2.5 h-4 w-4 shrink-0 text-muted" />
                <Command.Input
                  autoFocus
                  placeholder="Type a command or search..."
                  className="h-12 w-full bg-transparent text-sm text-ink placeholder:text-muted focus:outline-none"
                />
                <kbd className="hidden sm:inline-flex items-center rounded border border-hairline px-1.5 py-0.5 font-mono text-[10px] text-muted">
                  ESC
                </kbd>
              </div>

              <Command.List className="max-h-[340px] overflow-y-auto p-2">
                <Command.Empty className="py-8 text-center text-xs font-mono text-muted">
                  No matching commands found.
                </Command.Empty>

                <Command.Group
                  heading="Navigation"
                  className="px-2 py-1.5 text-[11px] font-mono uppercase tracking-wider text-muted"
                >
                  <CommandItem
                    onSelect={() => handleNavigate('#hero')}
                    icon={<Compass className="h-4 w-4" />}
                    label="Overview & Focus"
                    shortcut="01"
                  />
                  <CommandItem
                    onSelect={() => handleNavigate('#work')}
                    icon={<Layers className="h-4 w-4" />}
                    label="Projects & Interactive Sandboxes"
                    shortcut="02"
                  />
                  <CommandItem
                    onSelect={() => handleNavigate('#telemetry')}
                    icon={<Terminal className="h-4 w-4" />}
                    label="Telemetry & Ethos"
                    shortcut="03"
                  />
                </Command.Group>

                <Command.Group
                  heading="Preferences & Wellness"
                  className="mt-1 px-2 py-1.5 text-[11px] font-mono uppercase tracking-wider text-muted"
                >
                  <CommandItem
                    onSelect={() => {
                      toggleCalmMode();
                      onOpenChange(false);
                    }}
                    icon={<ShieldCheck className="h-4 w-4 text-accent" />}
                    label={
                      calmMode
                        ? 'Disable Calm Mode (Restore Motion)'
                        : 'Enable Calm Mode (Reduce Motion)'
                    }
                    shortcut={calmMode ? 'ON' : 'OFF'}
                  />
                  <CommandItem
                    onSelect={() => {
                      setTheme(theme === 'dark' ? 'warm' : 'dark');
                      onOpenChange(false);
                    }}
                    icon={
                      theme === 'dark' ? (
                        <Sun className="h-4 w-4" />
                      ) : (
                        <Moon className="h-4 w-4" />
                      )
                    }
                    label={
                      theme === 'dark'
                        ? 'Switch to Warm Parchment Theme'
                        : 'Switch to Cinema-Dark Theme'
                    }
                    shortcut={theme === 'dark' ? 'WARM' : 'DARK'}
                  />
                </Command.Group>

                <Command.Group
                  heading="Connect"
                  className="mt-1 px-2 py-1.5 text-[11px] font-mono uppercase tracking-wider text-muted"
                >
                  <CommandItem
                    onSelect={handleCopyEmail}
                    icon={
                      copiedEmail ? (
                        <Check className="h-4 w-4 text-accent" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )
                    }
                    label={
                      copiedEmail
                        ? `Copied ${CONTACT_EMAIL}`
                        : `Copy Email (${CONTACT_EMAIL})`
                    }
                  />
                  <CommandItem
                    onSelect={() => {
                      onOpenChange(false);
                      window.location.href = `mailto:${CONTACT_EMAIL}`;
                    }}
                    icon={<Mail className="h-4 w-4" />}
                    label="Compose Email"
                    trailing={<ArrowUpRight className="h-3.5 w-3.5 text-muted" />}
                  />
                  <CommandItem
                    onSelect={handleOpenGitHub}
                    icon={<GitHubIcon className="h-4 w-4" />}
                    label="Open GitHub Profile"
                    trailing={<ArrowUpRight className="h-3.5 w-3.5 text-muted" />}
                  />
                </Command.Group>
              </Command.List>
            </Command>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

interface CommandItemProps {
  icon: React.ReactNode;
  label: string;
  shortcut?: string;
  trailing?: React.ReactNode;
  onSelect: () => void;
}

function CommandItem({
  icon,
  label,
  shortcut,
  trailing,
  onSelect,
}: CommandItemProps) {
  return (
    <Command.Item
      onSelect={onSelect}
      className={cn(
        'flex items-center justify-between rounded-lg px-3 py-2.5 text-sm text-ink',
        'cursor-pointer select-none transition-colors',
        'aria-selected:bg-surface-hover data-[selected=true]:bg-surface-hover'
      )}
    >
      <span className="flex items-center gap-3">
        <span className="text-muted">{icon}</span>
        <span>{label}</span>
      </span>
      {shortcut && (
        <span className="font-mono text-[11px] text-muted">{shortcut}</span>
      )}
      {trailing}
    </Command.Item>
  );
}
