import { Command } from 'cmdk';
import {
  ArrowUpRight,
  BookOpen,
  CalendarCheck2,
  Check,
  Compass,
  Copy,
  FileCode2,
  GraduationCap,
  Heart,
  Layers,
  Mail,
  Moon,
  Radio,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Sun,
  Terminal,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { easeOutExpo } from '../../config/motion';
import { CONTACT_EMAIL, GITHUB_PROFILE_URL } from '../../config/site';
import { usePreferences } from '../../context/PreferencesContext';
import { cn } from '../../lib/utils';
import { useSmoothScroll } from '../providers/SmoothScrollProvider';
import type { EngineeringNoteId } from '../sections/EngineeringNotes';
import { GitHubIcon } from './GitHubIcon';
import { useToast } from './ToastProvider';

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onOpenEngineeringNote?: (noteId: EngineeringNoteId) => void;
}

const ACADEMIC_SUMMARY_BLURB =
  'Nejad Ihsan — B.Tech CSE @ IIIT Kottayam (2029, completed Sem 3) · https://nejadihsan.me · GitHub: @justcooking';

const EXTERNAL_LINKS = {
  qalbanion: 'https://qalbanion.vercel.app',
  ideamine: 'https://ideamine-iota.vercel.app',
  ihsanify: 'https://ihsanify.vercel.app',
  selectTube: 'https://justcooking.github.io/Select-Tube/',
  github: GITHUB_PROFILE_URL,
} as const;

const CALM_PALETTE_TRANSITION = {
  duration: 0.08,
  ease: 'easeOut',
} as const;

const STANDARD_PALETTE_TRANSITION = {
  duration: 0.14,
  ease: easeOutExpo,
} as const;

export function CommandPalette({
  open,
  onOpenChange,
  onOpenEngineeringNote,
}: CommandPaletteProps) {
  const { theme, setTheme, calmMode, toggleCalmMode } = usePreferences();
  const { scrollTo } = useSmoothScroll();
  const { showToast } = useToast();
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);
  const [copiedSummary, setCopiedSummary] = useState<boolean>(false);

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

  const handleJumpToNote = useCallback(
    (noteId: EngineeringNoteId) => {
      onOpenChange(false);
      onOpenEngineeringNote?.(noteId);
      scrollTo(`#note-${noteId}`);
    },
    [onOpenChange, onOpenEngineeringNote, scrollTo]
  );

  const handleOpenExternal = useCallback(
    (url: string) => {
      onOpenChange(false);
      window.open(url, '_blank', 'noopener,noreferrer');
    },
    [onOpenChange]
  );

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopiedEmail(true);
      showToast('Copied email to clipboard');
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      window.location.href = `mailto:${CONTACT_EMAIL}`;
    }
  }, [showToast]);

  const handleCopyAcademicSummary = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(ACADEMIC_SUMMARY_BLURB);
      setCopiedSummary(true);
      showToast('Copied academic & internship summary');
      window.setTimeout(() => setCopiedSummary(false), 1800);
    } catch {
      showToast('Copy unavailable in this browser');
    }
  }, [showToast]);

  const dialogTransition = calmMode
    ? CALM_PALETTE_TRANSITION
    : STANDARD_PALETTE_TRANSITION;

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[16vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={dialogTransition}
            onClick={() => onOpenChange(false)}
            className="fixed inset-0 bg-[var(--backdrop-scrim)] backdrop-blur-xs"
          />

          <motion.div
            initial={calmMode ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
            animate={calmMode ? { opacity: 1 } : { opacity: 1, scale: 1 }}
            exit={calmMode ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
            transition={dialogTransition}
            className={cn(
              'relative z-10 w-full max-w-lg overflow-hidden rounded-2xl',
              'border border-hairline-strong bg-surface shadow-[0_24px_64px_rgba(0,0,0,0.35)]'
            )}
          >
            <Command label="Portfolio command menu" className="w-full">
              <div className="flex items-center border-b border-hairline px-4">
                <Terminal
                  className="mr-2.5 h-4 w-4 shrink-0 text-muted"
                  aria-hidden="true"
                />
                <Command.Input
                  autoFocus
                  placeholder="Type a command, app, note, or section..."
                  className="h-12 w-full bg-transparent text-sm text-ink placeholder:text-muted focus:outline-none"
                />
                <kbd className="hidden sm:inline-flex items-center rounded border border-hairline bg-canvas/80 px-1.5 py-0.5 font-mono text-[10px] leading-none text-muted shadow-[0_1px_0_var(--border-subtle)]">
                  ESC
                </kbd>
              </div>

              <Command.List className="max-h-[360px] overflow-y-auto p-2">
                <Command.Empty className="py-8 text-center font-mono text-xs text-muted">
                  No matching commands found.
                </Command.Empty>

                <Command.Group
                  heading="Projects & Live Apps"
                  className="px-2 py-1.5 font-mono text-[11px] uppercase tracking-wider text-muted"
                >
                  <CommandItem
                    calmMode={calmMode}
                    onSelect={() =>
                      handleOpenExternal(EXTERNAL_LINKS.qalbanion)
                    }
                    icon={<Heart className="h-4 w-4 text-accent" />}
                    label="Launch Qalbanion (Live App)"
                    trailing={
                      <ArrowUpRight className="h-3.5 w-3.5 text-muted" />
                    }
                  />
                  <CommandItem
                    calmMode={calmMode}
                    onSelect={() => handleOpenExternal(EXTERNAL_LINKS.ideamine)}
                    icon={<Sparkles className="h-4 w-4 text-accent" />}
                    label="Launch IdeaMine (Live Vault)"
                    trailing={
                      <ArrowUpRight className="h-3.5 w-3.5 text-muted" />
                    }
                  />
                  <CommandItem
                    calmMode={calmMode}
                    onSelect={() => handleOpenExternal(EXTERNAL_LINKS.ihsanify)}
                    icon={<CalendarCheck2 className="h-4 w-4 text-accent" />}
                    label="Launch Ihsanify (Live Planner)"
                    trailing={
                      <ArrowUpRight className="h-3.5 w-3.5 text-muted" />
                    }
                  />
                  <CommandItem
                    calmMode={calmMode}
                    onSelect={() =>
                      handleOpenExternal(EXTERNAL_LINKS.selectTube)
                    }
                    icon={<Smartphone className="h-4 w-4 text-accent" />}
                    label="Explore Select Tube (APK & Release)"
                    trailing={
                      <ArrowUpRight className="h-3.5 w-3.5 text-muted" />
                    }
                  />
                  <CommandItem
                    calmMode={calmMode}
                    onSelect={() => handleOpenExternal(EXTERNAL_LINKS.github)}
                    icon={<GitHubIcon className="h-4 w-4" />}
                    label="GitHub Profile (@justcooking)"
                    trailing={
                      <ArrowUpRight className="h-3.5 w-3.5 text-muted" />
                    }
                  />
                </Command.Group>

                <Command.Group
                  heading="Engineering Craft & Notes"
                  className="mt-1 px-2 py-1.5 font-mono text-[11px] uppercase tracking-wider text-muted"
                >
                  <CommandItem
                    calmMode={calmMode}
                    onSelect={() => handleJumpToNote('fail-closed-media')}
                    icon={<FileCode2 className="h-4 w-4 text-accent" />}
                    label="Note 01: Fail-Closed Media Isolation (Select Tube)"
                    shortcut="N1"
                  />
                  <CommandItem
                    calmMode={calmMode}
                    onSelect={() => handleJumpToNote('directed-multigraph')}
                    icon={<FileCode2 className="h-4 w-4 text-accent" />}
                    label="Note 02: Directed Multigraph Genealogy (MyRoots)"
                    shortcut="N2"
                  />
                  <CommandItem
                    calmMode={calmMode}
                    onSelect={() => handleJumpToNote('consent-first-motion')}
                    icon={<FileCode2 className="h-4 w-4 text-accent" />}
                    label="Note 03: Consent-First Motion & 60fps Surfaces"
                    shortcut="N3"
                  />
                </Command.Group>

                <Command.Group
                  heading="Navigation"
                  className="mt-1 px-2 py-1.5 font-mono text-[11px] uppercase tracking-wider text-muted"
                >
                  <CommandItem
                    calmMode={calmMode}
                    onSelect={() => handleNavigate('#hero')}
                    icon={<Compass className="h-4 w-4" />}
                    label="Overview & Focus"
                    shortcut="00"
                  />
                  <CommandItem
                    calmMode={calmMode}
                    onSelect={() => handleNavigate('#work')}
                    icon={<Layers className="h-4 w-4" />}
                    label="Projects & Interactive Sandboxes"
                    shortcut="01"
                  />
                  <CommandItem
                    calmMode={calmMode}
                    onSelect={() => handleNavigate('#mind')}
                    icon={<Sparkles className="h-4 w-4" />}
                    label="First Principles: Mind & Logic"
                    shortcut="02"
                  />
                  <CommandItem
                    calmMode={calmMode}
                    onSelect={() => handleNavigate('#craft')}
                    icon={<BookOpen className="h-4 w-4" />}
                    label="Engineering Craft & Notes"
                    shortcut="03"
                  />
                  <CommandItem
                    calmMode={calmMode}
                    onSelect={() => handleNavigate('#off-clock')}
                    icon={<Radio className="h-4 w-4" />}
                    label="Beyond the Terminal & Manifesto"
                    shortcut="04"
                  />
                </Command.Group>

                <Command.Group
                  heading="Preferences & Wellness"
                  className="mt-1 px-2 py-1.5 font-mono text-[11px] uppercase tracking-wider text-muted"
                >
                  <CommandItem
                    calmMode={calmMode}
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
                    calmMode={calmMode}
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
                  heading="Contact & About"
                  className="mt-1 px-2 py-1.5 font-mono text-[11px] uppercase tracking-wider text-muted"
                >
                  <CommandItem
                    calmMode={calmMode}
                    onSelect={() => void handleCopyAcademicSummary()}
                    icon={
                      copiedSummary ? (
                        <Check className="h-4 w-4 text-accent" />
                      ) : (
                        <GraduationCap className="h-4 w-4 text-accent" />
                      )
                    }
                    label={
                      copiedSummary
                        ? 'Copied Academic & Internship Summary'
                        : 'Copy Academic & Internship Summary'
                    }
                    shortcut="ATS"
                  />
                  <CommandItem
                    calmMode={calmMode}
                    onSelect={() => void handleCopyEmail()}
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
                    shortcut="C"
                  />
                  <CommandItem
                    calmMode={calmMode}
                    onSelect={() => {
                      onOpenChange(false);
                      window.location.href = `mailto:${CONTACT_EMAIL}`;
                    }}
                    icon={<Mail className="h-4 w-4" />}
                    label="Compose Email"
                    trailing={
                      <ArrowUpRight className="h-3.5 w-3.5 text-muted" />
                    }
                  />
                </Command.Group>
              </Command.List>

              <div className="flex items-center justify-between border-t border-hairline bg-canvas/40 px-4 py-2 font-mono text-[10px] text-muted">
                <span className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1">
                    <kbd className="rounded border border-hairline bg-surface px-1 py-0.5 text-[9px] text-ink/80">
                      ↑↓
                    </kbd>
                    <span>Navigate</span>
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <kbd className="rounded border border-hairline bg-surface px-1 py-0.5 text-[9px] text-ink/80">
                      ↵
                    </kbd>
                    <span>Select</span>
                  </span>
                </span>
                <span>{calmMode ? 'Calm Mode Active' : 'Command Menu'}</span>
              </div>
            </Command>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

interface CommandItemProps {
  calmMode: boolean;
  icon: ReactNode;
  label: string;
  shortcut?: string;
  trailing?: ReactNode;
  onSelect: () => void;
}

function CommandItem({
  calmMode,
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
        'group relative flex cursor-pointer select-none items-center justify-between rounded-lg py-2.5 pl-3.5 pr-3 text-sm text-ink outline-none',
        'aria-selected:bg-surface-hover data-[selected=true]:bg-surface-hover'
      )}
    >
      {/* 2px emerald left accent bar on active/selected row */}
      <span
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute bottom-1.5 left-0 top-1.5 w-[2px] rounded-full bg-accent opacity-0',
          calmMode
            ? 'transition-opacity duration-75 ease-out'
            : 'scale-y-75 transition-[opacity,transform] duration-100 ease-out group-aria-selected:scale-y-100 group-data-[selected=true]:scale-y-100',
          'group-aria-selected:opacity-100 group-data-[selected=true]:opacity-100'
        )}
      />

      <span className="flex items-center gap-3">
        <span className="text-muted group-aria-selected:text-ink group-data-[selected=true]:text-ink">
          {icon}
        </span>
        <span>{label}</span>
      </span>

      {shortcut && (
        <kbd className="rounded border border-hairline bg-canvas/70 px-1.5 py-0.5 font-mono text-[10px] tabular-nums leading-none text-muted">
          {shortcut}
        </kbd>
      )}
      {trailing}
    </Command.Item>
  );
}
