import { Command, Moon, Sun } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from 'motion/react';
import { useEffect, useState } from 'react';
import { snappySpring } from '../../config/motion';
import { usePreferences } from '../../context/PreferencesContext';
import { useIsMacPlatform } from '../../hooks/useDeviceCapabilities';
import { cn } from '../../lib/utils';
import { useSmoothScroll } from '../providers/SmoothScrollProvider';

interface NavbarProps {
  onOpenCommandPalette: () => void;
}

const NAV_LINKS = [
  { id: 'hero', label: 'Overview', href: '#hero' },
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'mind', label: 'Mind', href: '#mind' },
  { id: 'craft', label: 'Craft', href: '#craft' },
  { id: 'telemetry', label: 'Telemetry', href: '#telemetry' },
] as const;

type NavHref = (typeof NAV_LINKS)[number]['href'];

const CALM_FADE = { duration: 0.08, ease: 'easeOut' } as const;

export function Navbar({ onOpenCommandPalette }: NavbarProps) {
  const { theme, toggleTheme, calmMode, toggleCalmMode } = usePreferences();
  const { scrollTo } = useSmoothScroll();
  const { scrollY } = useScroll();
  const isMac = useIsMacPlatform();

  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [activeHref, setActiveHref] = useState<NavHref>('#hero');
  const [hoveredHref, setHoveredHref] = useState<NavHref | null>(null);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const nextScrolled = latest > 48;
    setIsScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));
  });

  // Reading-line scroll-spy (height-agnostic so tall sections like #work always activate)
  useEffect(() => {
    let rafId: number | null = null;

    const updateActiveSection = () => {
      rafId = null;

      if (window.scrollY < 48) {
        setActiveHref((prev) => (prev === '#hero' ? prev : '#hero'));
        return;
      }

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 48
      ) {
        setActiveHref((prev) => (prev === '#telemetry' ? prev : '#telemetry'));
        return;
      }

      const activationY = window.innerHeight * 0.35;
      let currentHref: NavHref = '#hero';

      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= activationY) {
          currentHref = link.href;
        }
      }

      setActiveHref((prev) => (prev === currentHref ? prev : currentHref));
    };

    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  const pillTarget: NavHref = hoveredHref ?? activeHref;
  const tapMotion = calmMode ? undefined : { scale: 0.96 };
  const pillTransition = calmMode ? CALM_FADE : snappySpring;

  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-40 flex justify-center px-4">
      <nav
        aria-label="Primary"
        className={cn(
          'pointer-events-auto relative flex items-center gap-1.5 sm:gap-2 rounded-full border bg-[var(--glass-bg)] px-2.5 py-1.5 backdrop-blur-md',
          isScrolled
            ? 'border-hairline-strong shadow-[0_12px_36px_rgba(0,0,0,0.22)]'
            : 'border-hairline shadow-[0_6px_24px_rgba(0,0,0,0.1)]'
        )}
      >
        {/* Crisp 1px specular top-edge highlight on scroll */}
        <span
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute inset-x-6 -top-px h-px bg-gradient-to-r from-transparent via-ink/25 to-transparent transition-opacity duration-150',
            isScrolled ? 'opacity-100' : 'opacity-0'
          )}
        />

        <motion.button
          type="button"
          onClick={() => {
            setActiveHref('#hero');
            scrollTo('#hero');
          }}
          whileTap={tapMotion}
          transition={pillTransition}
          className="flex cursor-pointer items-center gap-2 rounded-full px-2.5 py-1 font-mono text-xs tracking-tight text-ink hover:bg-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-accent"
          />
          <span className="font-medium">nejadihsan.me</span>
        </motion.button>

        <div
          onMouseLeave={() => setHoveredHref(null)}
          className="hidden sm:flex items-center gap-0.5 border-l border-hairline pl-2"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activeHref === item.href;
            const isHighlighted = pillTarget === item.href;

            return (
              <button
                key={item.href}
                type="button"
                onClick={() => {
                  setActiveHref(item.href);
                  scrollTo(item.href);
                }}
                onMouseEnter={() => setHoveredHref(item.href)}
                onFocus={() => setHoveredHref(item.href)}
                onBlur={() => setHoveredHref(null)}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'relative cursor-pointer rounded-full px-3 py-1 text-xs font-medium outline-none focus-visible:ring-2 focus-visible:ring-accent',
                  isHighlighted ? 'text-ink' : 'text-muted hover:text-ink'
                )}
              >
                {isHighlighted && (
                  <motion.span
                    layoutId={calmMode ? undefined : 'nav-pill'}
                    aria-hidden="true"
                    transition={pillTransition}
                    className="absolute inset-0 z-0 rounded-full border border-hairline bg-surface-hover"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1 border-l border-hairline pl-1.5 sm:pl-2">
          {/* Digital wellness Calm Mode badge */}
          <motion.button
            type="button"
            onClick={toggleCalmMode}
            aria-pressed={calmMode}
            aria-label={calmMode ? 'Disable Calm Mode' : 'Enable Calm Mode'}
            whileTap={tapMotion}
            transition={pillTransition}
            className={cn(
              'flex cursor-pointer items-center gap-2 rounded-full border px-2.5 py-1 font-mono text-[11px] tracking-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
              calmMode
                ? 'border-[var(--accent-border)] bg-accent-soft text-accent'
                : 'border-hairline bg-surface/60 text-muted hover:border-hairline-strong hover:text-ink'
            )}
          >
            <span
              aria-hidden="true"
              className="relative flex h-2 w-2 items-center justify-center"
            >
              {/* Static halo when Calm Mode is active so Calm Mode never animates ambient motion */}
              {calmMode && (
                <span className="absolute inset-0 scale-150 rounded-full bg-accent/25" />
              )}
              <span
                className={cn(
                  'relative h-1.5 w-1.5 rounded-full',
                  calmMode ? 'bg-accent' : 'bg-muted/50'
                )}
              />
            </span>
            <span>Calm</span>
          </motion.button>

          {/* Theme Toggle with instantaneous popLayout cross-rotation */}
          <motion.button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === 'dark'
                ? 'Switch to Warm Parchment theme'
                : 'Switch to Cinema-Dark theme'
            }
            whileTap={calmMode ? undefined : { scale: 0.92 }}
            transition={pillTransition}
            className="relative flex h-7 w-7 cursor-pointer items-center justify-center overflow-hidden rounded-full text-muted hover:bg-surface-hover hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={theme}
                initial={
                  calmMode
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        rotate: theme === 'dark' ? -90 : 90,
                        scale: 0.65,
                      }
                }
                animate={
                  calmMode
                    ? { opacity: 1 }
                    : { opacity: 1, rotate: 0, scale: 1 }
                }
                exit={
                  calmMode
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        rotate: theme === 'dark' ? 90 : -90,
                        scale: 0.65,
                      }
                }
                transition={pillTransition}
                className="flex items-center justify-center"
              >
                {theme === 'dark' ? (
                  <Sun className="h-3.5 w-3.5" />
                ) : (
                  <Moon className="h-3.5 w-3.5" />
                )}
              </motion.span>
            </AnimatePresence>
          </motion.button>

          {/* Command Palette trigger with keycap badge */}
          <motion.button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open command palette"
            whileTap={tapMotion}
            transition={pillTransition}
            className="flex cursor-pointer items-center gap-1.5 rounded-full border border-hairline bg-surface pl-2 pr-1.5 py-1 text-[11px] font-mono text-muted hover:border-hairline-strong hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <Command className="h-3 w-3 shrink-0" aria-hidden="true" />
            <kbd className="inline-flex items-center rounded border border-hairline bg-canvas/90 px-1.5 py-0.5 font-mono text-[10px] leading-none text-ink/80 shadow-[0_1px_0_var(--border-subtle)]">
              {isMac ? '⌘K' : 'Ctrl K'}
            </kbd>
          </motion.button>
        </div>
      </nav>
    </header>
  );
}
