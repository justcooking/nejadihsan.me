import { Command, Moon, ShieldCheck, Sun } from 'lucide-react';
import { motion } from 'motion/react';
import { useMotionPreferences } from '../../config/motion';
import { usePreferences } from '../../context/PreferencesContext';
import { cn } from '../../lib/utils';
import { useSmoothScroll } from '../providers/SmoothScrollProvider';

interface NavbarProps {
  onOpenCommandPalette: () => void;
}

const NAV_LINKS = [
  { label: 'Overview', href: '#hero' },
  { label: 'Work', href: '#work' },
  { label: 'Telemetry', href: '#telemetry' },
] as const;

export function Navbar({ onOpenCommandPalette }: NavbarProps) {
  const { theme, toggleTheme, calmMode, toggleCalmMode } = usePreferences();
  const { snappy, calmMode: isCalm } = useMotionPreferences();
  const { scrollTo } = useSmoothScroll();

  return (
    <header className="fixed inset-x-0 top-4 z-40 flex justify-center px-4 pointer-events-none">
      <nav
        aria-label="Primary"
        className={cn(
          'pointer-events-auto flex items-center gap-1.5 sm:gap-2 rounded-full',
          'border border-hairline bg-[var(--glass-bg)] backdrop-blur-md',
          'px-2.5 py-1.5 shadow-[0_8px_32px_rgba(0,0,0,0.12)]'
        )}
      >
        <button
          type="button"
          onClick={() => scrollTo('#hero')}
          className="flex items-center gap-2 rounded-full px-2.5 py-1 text-xs font-mono tracking-tight text-ink hover:bg-surface-hover transition-colors cursor-pointer"
        >
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-accent"
          />
          <span className="font-medium">nejadihsan.me</span>
        </button>

        <div className="hidden sm:flex items-center border-l border-hairline pl-2 gap-0.5">
          {NAV_LINKS.map((item) => (
            <button
              key={item.href}
              type="button"
              onClick={() => scrollTo(item.href)}
              className="rounded-full px-3 py-1 text-xs font-medium text-muted hover:text-ink hover:bg-surface-hover transition-colors cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1 border-l border-hairline pl-1.5 sm:pl-2">
          <motion.button
            type="button"
            onClick={toggleCalmMode}
            aria-pressed={calmMode}
            aria-label={calmMode ? 'Disable Calm Mode' : 'Enable Calm Mode'}
            whileTap={isCalm ? undefined : { scale: 0.96 }}
            transition={snappy}
            className={cn(
              'flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-mono transition-colors cursor-pointer border',
              calmMode
                ? 'border-accent/40 bg-accent-soft text-accent'
                : 'border-transparent text-muted hover:text-ink hover:bg-surface-hover'
            )}
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Calm Mode</span>
          </motion.button>

          <motion.button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === 'dark'
                ? 'Switch to Warm Parchment theme'
                : 'Switch to Cinema-Dark theme'
            }
            whileTap={isCalm ? undefined : { scale: 0.94 }}
            transition={snappy}
            className="flex h-7 w-7 items-center justify-center rounded-full text-muted hover:text-ink hover:bg-surface-hover transition-colors cursor-pointer"
          >
            {theme === 'dark' ? (
              <Sun className="h-3.5 w-3.5" />
            ) : (
              <Moon className="h-3.5 w-3.5" />
            )}
          </motion.button>

          <motion.button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open command palette"
            whileTap={isCalm ? undefined : { scale: 0.96 }}
            transition={snappy}
            className="flex items-center gap-1 rounded-full border border-hairline bg-surface px-2.5 py-1 text-[11px] font-mono text-muted hover:text-ink hover:border-hairline-strong transition-colors cursor-pointer"
          >
            <Command className="h-3 w-3" />
            <span>K</span>
          </motion.button>
        </div>
      </nav>
    </header>
  );
}
