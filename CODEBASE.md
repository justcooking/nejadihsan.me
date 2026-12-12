# nejadihsan.me — Full Codebase Snapshot

Generated snapshot of configuration and `src/` text/code files for context sharing.

## File Index
- `package.json`
- `vite.config.ts`
- `tsconfig.app.json`
- `index.html`
- `src/App.css`
- `src/App.tsx`
- `src/components/layout/Navbar.tsx`
- `src/components/layout/TelemetryFooter.tsx`
- `src/components/providers/SmoothScrollProvider.tsx`
- `src/components/sandboxes/CapturabicSandbox.tsx`
- `src/components/sandboxes/IdeaMineSandbox.tsx`
- `src/components/sandboxes/MyRootsSandbox.tsx`
- `src/components/sandboxes/QalbanionSandbox.tsx`
- `src/components/sandboxes/SelectTubeSandbox.tsx`
- `src/components/sections/Hero.tsx`
- `src/components/sections/ProjectsBento.tsx`
- `src/components/ui/CommandPalette.tsx`
- `src/components/ui/GitHubIcon.tsx`
- `src/components/ui/MagneticButton.tsx`
- `src/components/ui/ProjectCaseStudyModal.tsx`
- `src/config/motion.ts`
- `src/context/PreferencesContext.tsx`
- `src/index.css`
- `src/lib/utils.ts`
- `src/main.tsx`

## `package.json`

````json
{
  "name": "portfolio",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "lint": "oxlint",
    "preview": "vite preview"
  },
  "dependencies": {
    "@tailwindcss/vite": "^4.3.5",
    "clsx": "^2.1.1",
    "cmdk": "^1.1.1",
    "lenis": "^1.3.30",
    "lucide-react": "^1.91.0",
    "motion": "^15.0.2",
    "react": "^19.3.1",
    "react-dom": "^19.3.1",
    "tailwind-merge": "^3.7.3",
    "tailwindcss": "^4.3.5"
  },
  "devDependencies": {
    "@types/node": "^26.6.6",
    "@types/react": "^19.3.0",
    "@types/react-dom": "^19.3.0",
    "@vitejs/plugin-react": "^6.3.0",
    "oxlint": "^1.94.0",
    "typescript": "~7.0.2",
    "vite": "^8.4.0"
  }
}
````

## `vite.config.ts`

````ts
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
});
````

## `tsconfig.app.json`

````json
{
  "compilerOptions": {
    "tsBuildInfoFile": "./node_modules/.tmp/tsconfig.app.tsbuildinfo",
    "target": "es2023",
    "lib": ["ES2023", "DOM"],
    "module": "esnext",
    "types": ["vite/client"],
    "allowArbitraryExtensions": true,
    "skipLibCheck": true,

    /* Bundler mode */
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "verbatimModuleSyntax": true,
    "moduleDetection": "force",
    "noEmit": true,
    "jsx": "react-jsx",

    /* Linting */
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "erasableSyntaxOnly": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["src"]
}
````

## `index.html`

````html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Nejad Ihsan — Design Engineer</title>
    <meta
      name="description"
      content="Portfolio of Nejad Ihsan — Computer Science developer focusing on Web Engineering, Agentic AI & Automation, and Cyber Mental Health / Child Safety."
    />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
      rel="stylesheet"
    />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
````

## `src/App.css`

````css
.counter {
  font-size: 16px;
  padding: 5px 10px;
  border-radius: 5px;
  color: var(--accent);
  background: var(--accent-bg);
  border: 2px solid transparent;
  transition: border-color 0.3s;
  margin-bottom: 24px;

  &:hover {
    border-color: var(--accent-border);
  }
  &:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }
}

.hero {
  position: relative;

  .base,
  .framework,
  .vite {
    inset-inline: 0;
    margin: 0 auto;
  }

  .base {
    width: 170px;
    position: relative;
    z-index: 0;
  }

  .framework,
  .vite {
    position: absolute;
  }

  .framework {
    z-index: 1;
    top: 34px;
    height: 28px;
    transform: perspective(2000px) rotateZ(300deg) rotateX(44deg) rotateY(39deg)
      scale(1.4);
  }

  .vite {
    z-index: 0;
    top: 107px;
    height: 26px;
    width: auto;
    transform: perspective(2000px) rotateZ(300deg) rotateX(40deg) rotateY(39deg)
      scale(0.8);
  }
}

#center {
  display: flex;
  flex-direction: column;
  gap: 25px;
  place-content: center;
  place-items: center;
  flex-grow: 1;

  @media (max-width: 1024px) {
    padding: 32px 20px 24px;
    gap: 18px;
  }
}

#next-steps {
  display: flex;
  border-top: 1px solid var(--border);
  text-align: left;

  & > div {
    flex: 1 1 0;
    padding: 32px;
    @media (max-width: 1024px) {
      padding: 24px 20px;
    }
  }

  .icon {
    margin-bottom: 16px;
    width: 22px;
    height: 22px;
  }

  @media (max-width: 1024px) {
    flex-direction: column;
    text-align: center;
  }
}

#docs {
  border-right: 1px solid var(--border);

  @media (max-width: 1024px) {
    border-right: none;
    border-bottom: 1px solid var(--border);
  }
}

#next-steps ul {
  list-style: none;
  padding: 0;
  display: flex;
  gap: 8px;
  margin: 32px 0 0;

  .logo {
    height: 18px;
  }

  a {
    color: var(--text-h);
    font-size: 16px;
    border-radius: 6px;
    background: var(--social-bg);
    display: flex;
    padding: 6px 12px;
    align-items: center;
    gap: 8px;
    text-decoration: none;
    transition: box-shadow 0.3s;

    &:hover {
      box-shadow: var(--shadow);
    }
    .button-icon {
      height: 18px;
      width: 18px;
    }
  }

  @media (max-width: 1024px) {
    margin-top: 20px;
    flex-wrap: wrap;
    justify-content: center;

    li {
      flex: 1 1 calc(50% - 8px);
    }

    a {
      width: 100%;
      justify-content: center;
      box-sizing: border-box;
    }
  }
}

#spacer {
  height: 88px;
  border-top: 1px solid var(--border);
  @media (max-width: 1024px) {
    height: 48px;
  }
}

.ticks {
  position: relative;
  width: 100%;

  &::before,
  &::after {
    content: '';
    position: absolute;
    top: -4.5px;
    border: 5px solid transparent;
  }

  &::before {
    left: 0;
    border-left-color: var(--border);
  }
  &::after {
    right: 0;
    border-right-color: var(--border);
  }
}
````

## `src/App.tsx`

````tsx
import { useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { TelemetryFooter } from './components/layout/TelemetryFooter';
import { SmoothScrollProvider } from './components/providers/SmoothScrollProvider';
import { Hero } from './components/sections/Hero';
import { ProjectsBento } from './components/sections/ProjectsBento';
import { CommandPalette } from './components/ui/CommandPalette';
import { PreferencesProvider } from './context/PreferencesContext';

function PortfolioShell() {
  const [commandOpen, setCommandOpen] = useState(false);

  return (
    <div className="relative flex min-h-svh flex-col bg-canvas text-ink">
      {/* Subtle radial-masked dot grid */}
      <div
        aria-hidden="true"
        className="bg-dot-grid pointer-events-none fixed inset-0 z-0"
      />

      {/* Lightweight zero-image SVG noise/grain overlay */}
      <div
        aria-hidden="true"
        className="bg-noise-overlay fixed inset-0 z-50"
      />

      <Navbar onOpenCommandPalette={() => setCommandOpen(true)} />

      <main className="relative z-10 flex-1">
        <Hero onOpenCommandPalette={() => setCommandOpen(true)} />
        <ProjectsBento />
      </main>

      <div className="relative z-10">
        <TelemetryFooter />
      </div>

      <CommandPalette open={commandOpen} onOpenChange={setCommandOpen} />
    </div>
  );
}

export function App() {
  return (
    <PreferencesProvider>
      <SmoothScrollProvider>
        <PortfolioShell />
      </SmoothScrollProvider>
    </PreferencesProvider>
  );
}

export default App;
````

## `src/components/layout/Navbar.tsx`

````tsx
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
import { cn } from '../../lib/utils';
import { useSmoothScroll } from '../providers/SmoothScrollProvider';

interface NavbarProps {
  onOpenCommandPalette: () => void;
}

const NAV_LINKS = [
  { id: 'hero', label: 'Overview', href: '#hero' },
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'telemetry', label: 'Telemetry', href: '#telemetry' },
] as const;

type NavHref = (typeof NAV_LINKS)[number]['href'];

const CALM_FADE = { duration: 0.08, ease: 'easeOut' } as const;

function useIsMacPlatform(): boolean {
  const [isMac, setIsMac] = useState<boolean>(true);

  useEffect(() => {
    const source = navigator.platform || navigator.userAgent;
    setIsMac(/Mac|iPhone|iPad|iPod/i.test(source));
  }, []);

  return isMac;
}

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

  useEffect(() => {
    const sections = NAV_LINKS.map((link) =>
      document.getElementById(link.id)
    ).filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const id = visible[0].target.id;
          const match = NAV_LINKS.find((link) => link.id === id);
          if (match) {
            setActiveHref(match.href);
          }
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const pillTarget: NavHref = hoveredHref ?? activeHref;
  const tapMotion = calmMode ? undefined : { scale: 0.96 };
  const pillTransition = calmMode ? CALM_FADE : snappySpring;

  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-40 flex justify-center px-4">
      <nav
        aria-label="Primary"
        className={cn(
          'pointer-events-auto relative flex items-center gap-1.5 sm:gap-2 rounded-full border bg-[var(--glass-bg)]',
          isScrolled
            ? 'px-2 py-1.5 backdrop-blur-md border-hairline-strong shadow-[0_12px_36px_rgba(0,0,0,0.22)]'
            : 'px-3 py-1.5 backdrop-blur-sm border-hairline shadow-[0_6px_24px_rgba(0,0,0,0.1)]'
        )}
      >
        {/* Crisp 1px specular top-edge highlight on scroll compression */}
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
          className="flex cursor-pointer items-center gap-2 rounded-full px-2.5 py-1 font-mono text-xs tracking-tight text-ink hover:bg-surface-hover"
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
                  'relative cursor-pointer rounded-full px-3 py-1 text-xs font-medium outline-none focus-visible:ring-1 focus-visible:ring-accent',
                  isHighlighted ? 'text-ink' : 'text-muted hover:text-ink'
                )}
              >
                {isHighlighted && (
                  <motion.span
                    layoutId="nav-pill"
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
              'flex cursor-pointer items-center gap-2 rounded-full border px-2.5 py-1 font-mono text-[11px] tracking-tight',
              calmMode
                ? 'border-[#10B981]/35 bg-accent-soft text-accent'
                : 'border-hairline bg-surface/60 text-muted hover:border-hairline-strong hover:text-ink'
            )}
          >
            <span
              aria-hidden="true"
              className="relative flex h-2 w-2 items-center justify-center"
            >
              {/* Static halo when Calm Mode is active so Calm Mode never animates ambient motion */}
              {calmMode && (
                <span className="absolute inset-0 scale-150 rounded-full bg-[#10B981]/25" />
              )}
              <span
                className={cn(
                  'relative h-1.5 w-1.5 rounded-full',
                  calmMode ? 'bg-[#10B981]' : 'bg-muted/50'
                )}
              />
            </span>
            <span>Calm</span>
          </motion.button>

          {/* Theme Toggle with spring icon morph */}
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
            className="relative flex h-7 w-7 cursor-pointer items-center justify-center overflow-hidden rounded-full text-muted hover:bg-surface-hover hover:text-ink"
          >
            <AnimatePresence mode="wait" initial={false}>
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
            className="flex cursor-pointer items-center gap-1.5 rounded-full border border-hairline bg-surface pl-2 pr-1.5 py-1 text-[11px] font-mono text-muted hover:border-hairline-strong hover:text-ink"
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
````

## `src/components/layout/TelemetryFooter.tsx`

````tsx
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
````

## `src/components/providers/SmoothScrollProvider.tsx`

````tsx
import Lenis from 'lenis';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type ReactNode,
} from 'react';
import { usePreferences } from '../../context/PreferencesContext';

interface SmoothScrollContextValue {
  scrollTo: (target: string | number) => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollTo: () => {},
});

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const { calmMode } = usePreferences();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (calmMode) {
      lenisRef.current?.destroy();
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;
    let rafId = 0;

    function raf(time: number) {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    }

    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [calmMode]);

  const scrollTo = useCallback(
    (target: string | number) => {
      if (!calmMode && lenisRef.current) {
        lenisRef.current.scrollTo(target, { offset: -88 });
        return;
      }

      if (typeof target === 'number') {
        window.scrollTo({ top: target, behavior: 'auto' });
        return;
      }

      const element = document.querySelector(target);
      if (element) {
        element.scrollIntoView({ behavior: 'auto', block: 'start' });
      }
    },
    [calmMode]
  );

  return (
    <SmoothScrollContext.Provider value={{ scrollTo }}>
      {children}
    </SmoothScrollContext.Provider>
  );
}

export function useSmoothScroll(): SmoothScrollContextValue {
  return useContext(SmoothScrollContext);
}
````

## `src/components/sandboxes/CapturabicSandbox.tsx`

````tsx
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
````

## `src/components/sandboxes/IdeaMineSandbox.tsx`

````tsx
import { Sparkles } from 'lucide-react';
import { useState } from 'react';
import { usePreferences } from '../../context/PreferencesContext';
import { cn } from '../../lib/utils';

interface IdeaNode {
  id: string;
  label: string;
  x: number;
  y: number;
  confidence: string;
  related: readonly string[];
}

const IDEA_NODES: readonly IdeaNode[] = [
  {
    id: 'vault',
    label: 'Local Vault',
    x: 68,
    y: 40,
    confidence: '0.96',
    related: ['rls', 'fuzzy'],
  },
  {
    id: 'rls',
    label: 'RLS Policy',
    x: 232,
    y: 36,
    confidence: '0.93',
    related: ['vault', 'agent'],
  },
  {
    id: 'fuzzy',
    label: 'Fuzzy Recall',
    x: 78,
    y: 118,
    confidence: '0.91',
    related: ['vault', 'agent'],
  },
  {
    id: 'agent',
    label: 'Gemini Edge',
    x: 226,
    y: 114,
    confidence: '0.95',
    related: ['rls', 'fuzzy'],
  },
] as const;

const EDGES: readonly [string, string][] = [
  ['vault', 'rls'],
  ['vault', 'fuzzy'],
  ['rls', 'agent'],
  ['fuzzy', 'agent'],
  ['vault', 'agent'],
] as const;

export function IdeaMineSandbox() {
  const { calmMode } = usePreferences();
  const [activeId, setActiveId] = useState<string>('vault');

  const activeNode =
    IDEA_NODES.find((node) => node.id === activeId) ?? IDEA_NODES[0];

  return (
    <div className="mt-5 flex flex-1 flex-col justify-between gap-3 rounded-2xl border border-hairline bg-canvas/75 p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
          Semantic Idea Graph
        </span>
        <span className="inline-flex items-center gap-1 rounded-full border border-accent/35 bg-accent-soft px-2 py-0.5 font-mono text-[10px] text-accent">
          <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
          <span>{activeNode.confidence} match</span>
        </span>
      </div>

      <div className="rounded-xl border border-hairline bg-surface p-2">
        <svg
          viewBox="0 0 300 156"
          role="img"
          aria-label="Interactive 4-node semantic idea graph"
          className="h-36 w-full select-none"
        >
          {EDGES.map(([fromId, toId]) => {
            const from = IDEA_NODES.find((n) => n.id === fromId);
            const to = IDEA_NODES.find((n) => n.id === toId);
            if (!from || !to) return null;

            const isIlluminated =
              activeId === fromId || activeId === toId;

            return (
              <line
                key={`${fromId}-${toId}`}
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                stroke={
                  isIlluminated
                    ? 'var(--accent-safety)'
                    : 'var(--border-strong)'
                }
                strokeWidth={isIlluminated ? 1.8 : 1}
                strokeOpacity={isIlluminated ? 0.9 : 0.45}
                className={
                  calmMode ? undefined : 'transition-opacity duration-150'
                }
              />
            );
          })}

          {IDEA_NODES.map((node) => {
            const isSelected = node.id === activeId;
            const isConnected = activeNode.related.includes(node.id);

            return (
              <g
                key={node.id}
                role="button"
                tabIndex={0}
                aria-label={`Inspect ${node.label} node`}
                onClick={() => setActiveId(node.id)}
                onMouseEnter={() => {
                  if (!calmMode) setActiveId(node.id);
                }}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    setActiveId(node.id);
                  }
                }}
                className="cursor-pointer outline-none"
              >
                <rect
                  x={node.x - 46}
                  y={node.y - 14}
                  width={92}
                  height={28}
                  rx={14}
                  fill={
                    isSelected
                      ? 'var(--accent-safety-soft)'
                      : 'var(--bg-canvas)'
                  }
                  stroke={
                    isSelected || isConnected
                      ? 'var(--accent-safety)'
                      : 'var(--border-strong)'
                  }
                  strokeWidth={isSelected ? 1.5 : 1}
                />
                <text
                  x={node.x}
                  y={node.y + 4}
                  textAnchor="middle"
                  className={cn(
                    'font-mono text-[10px]',
                    isSelected ? 'fill-accent font-medium' : 'fill-ink'
                  )}
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="flex items-center justify-between gap-2 border-t border-hairline pt-2.5 font-mono text-[10px]">
        <span className="truncate text-muted">
          Edge Function + Local Fuzzy Recall
        </span>
        <span className="shrink-0 text-accent">{activeNode.label}</span>
      </div>
    </div>
  );
}
````

## `src/components/sandboxes/MyRootsSandbox.tsx`

````tsx
import { GitBranch } from 'lucide-react';
import { useMemo, useState } from 'react';
import { usePreferences } from '../../context/PreferencesContext';
import { cn } from '../../lib/utils';

type TreeNodeId = 'G0' | 'P1' | 'P2' | 'C1' | 'C2';

interface TreeNode {
  id: TreeNodeId;
  label: string;
  parent: TreeNodeId | null;
  x: number;
  y: number;
}

const TREE_NODES: readonly TreeNode[] = [
  { id: 'G0', label: 'A. Root', parent: null, x: 150, y: 26 },
  { id: 'P1', label: 'Nadia', parent: 'G0', x: 82, y: 78 },
  { id: 'P2', label: 'Tariq', parent: 'G0', x: 218, y: 78 },
  { id: 'C1', label: 'Zayd', parent: 'P1', x: 54, y: 132 },
  { id: 'C2', label: 'Hana', parent: 'P2', x: 246, y: 132 },
] as const;

const NODE_MAP: Record<TreeNodeId, TreeNode> = {
  G0: TREE_NODES[0],
  P1: TREE_NODES[1],
  P2: TREE_NODES[2],
  C1: TREE_NODES[3],
  C2: TREE_NODES[4],
};

function getAncestors(id: TreeNodeId): TreeNodeId[] {
  const path: TreeNodeId[] = [];
  let current: TreeNodeId | null = id;
  while (current !== null) {
    path.push(current);
    current = NODE_MAP[current].parent;
  }
  return path;
}

interface KinshipResult {
  lca: TreeNodeId;
  degree: number;
  label: string;
  highlightedEdges: Set<string>;
}

function computeKinship(a: TreeNodeId, b: TreeNodeId): KinshipResult {
  const pathA = getAncestors(a);
  const pathB = getAncestors(b);
  const setB = new Set(pathB);

  const lca = pathA.find((nodeId) => setB.has(nodeId)) ?? 'G0';
  const distA = pathA.indexOf(lca);
  const distB = pathB.indexOf(lca);
  const degree = distA + distB;

  const highlightedEdges = new Set<string>();
  for (let i = 0; i < distA; i++) {
    highlightedEdges.add(`${pathA[i + 1]}->${pathA[i]}`);
  }
  for (let i = 0; i < distB; i++) {
    highlightedEdges.add(`${pathB[i + 1]}->${pathB[i]}`);
  }

  let label = 'Lineal Kin';
  if (distA === 0 && distB === 0) {
    label = 'Self · Degree 0';
  } else if (distA === 0 || distB === 0) {
    label =
      degree === 1
        ? 'Parent–Child · Degree 1'
        : 'Grandparent–Grandchild · Degree 2';
  } else if (distA === 1 && distB === 1) {
    label = 'Siblings · Degree 2';
  } else if (distA === 2 && distB === 2) {
    label = 'First Cousins · Degree 4';
  } else {
    label = `Avuncular (Uncle/Aunt) · Degree ${degree}`;
  }

  return { lca, degree, label, highlightedEdges };
}

export function MyRootsSandbox() {
  const { calmMode } = usePreferences();
  const [selectedPair, setSelectedPair] = useState<[TreeNodeId, TreeNodeId]>([
    'C1',
    'C2',
  ]);

  const kinship = useMemo(
    () => computeKinship(selectedPair[0], selectedPair[1]),
    [selectedPair]
  );

  const handleSelectNode = (id: TreeNodeId) => {
    setSelectedPair((prev) => {
      if (prev[0] === id || prev[1] === id) return prev;
      return [prev[1], id];
    });
  };

  return (
    <div className="mt-5 flex flex-1 flex-col justify-between gap-3 rounded-2xl border border-hairline bg-canvas/75 p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-muted">
          <GitBranch className="h-3 w-3 text-accent" aria-hidden="true" />
          <span>Click any 2 nodes · LCA</span>
        </span>
        <span className="font-mono text-[10px] text-accent">
          LCA: {NODE_MAP[kinship.lca].label}
        </span>
      </div>

      <div className="rounded-xl border border-hairline bg-surface p-2">
        <svg
          viewBox="0 0 300 156"
          role="img"
          aria-label="Interactive 5-node directed genealogy multigraph"
          className="h-36 w-full select-none"
        >
          {TREE_NODES.map((node) => {
            if (!node.parent) return null;
            const parent = NODE_MAP[node.parent];
            const edgeKey = `${parent.id}->${node.id}`;
            const isHighlighted = kinship.highlightedEdges.has(edgeKey);

            return (
              <line
                key={edgeKey}
                x1={parent.x}
                y1={parent.y}
                x2={node.x}
                y2={node.y}
                stroke={
                  isHighlighted
                    ? 'var(--accent-safety)'
                    : 'var(--border-strong)'
                }
                strokeWidth={isHighlighted ? 2 : 1.1}
                strokeOpacity={isHighlighted ? 1 : 0.45}
                className={
                  calmMode ? undefined : 'transition-opacity duration-150'
                }
              />
            );
          })}

          {TREE_NODES.map((node) => {
            const isEndpoint =
              selectedPair[0] === node.id || selectedPair[1] === node.id;
            const isLca = kinship.lca === node.id;

            return (
              <g
                key={node.id}
                role="button"
                tabIndex={0}
                aria-label={`Select ${node.label} for kinship calculation`}
                onClick={() => handleSelectNode(node.id)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    handleSelectNode(node.id);
                  }
                }}
                className="cursor-pointer outline-none"
              >
                <rect
                  x={node.x - 34}
                  y={node.y - 13}
                  width={68}
                  height={26}
                  rx={13}
                  fill={
                    isEndpoint
                      ? 'var(--accent-safety-soft)'
                      : 'var(--bg-canvas)'
                  }
                  stroke={
                    isEndpoint || isLca
                      ? 'var(--accent-safety)'
                      : 'var(--border-strong)'
                  }
                  strokeWidth={isEndpoint || isLca ? 1.6 : 1}
                />
                <text
                  x={node.x}
                  y={node.y + 4}
                  textAnchor="middle"
                  className={cn(
                    'font-mono text-[10px]',
                    isEndpoint || isLca
                      ? 'fill-accent font-medium'
                      : 'fill-ink'
                  )}
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="flex items-center justify-between gap-2 border-t border-hairline pt-2.5 font-mono text-[10px]">
        <span className="truncate text-ink/90">{kinship.label}</span>
        <span className="shrink-0 text-muted">
          {NODE_MAP[selectedPair[0]].label} ↔ {NODE_MAP[selectedPair[1]].label}
        </span>
      </div>
    </div>
  );
}
````

## `src/components/sandboxes/QalbanionSandbox.tsx`

````tsx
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
````

## `src/components/sandboxes/SelectTubeSandbox.tsx`

````tsx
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
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-accent/45 bg-accent-soft px-3 py-1.5 font-mono text-[11px] font-medium text-accent hover:border-accent"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Add Channel</span>
                </motion.button>
              ) : (
                <div className="flex items-center gap-1.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/40 bg-amber-500/12 px-3 py-1.5 font-mono text-[11px] text-amber-600 dark:text-amber-300">
                    <Clock className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>
                      2h Cooling-Off Lock · {formatCountdown(coolingSeconds)}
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
            <div className="flex items-start gap-2.5 rounded-xl border border-accent/35 bg-accent-soft p-3">
              <Lock
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent"
                aria-hidden="true"
              />
              <div>
                <p className="font-mono text-[11px] font-medium text-ink">
                  BCrypt Parent Lock
                </p>
                <p className="mt-0.5 text-[11px] leading-snug text-muted">
                  Salted PIN hash guards all profile &amp; channel edits.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5 rounded-xl border border-accent/35 bg-accent-soft p-3">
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

            <div className="flex items-start gap-2.5 rounded-xl border border-accent/35 bg-accent-soft p-3">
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
````

## `src/components/sections/Hero.tsx`

````tsx
import {
  Activity,
  ArrowDownRight,
  Bot,
  Command,
  Shield,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  type Variants,
} from 'motion/react';
import { useCallback, useEffect, useState, type PointerEvent } from 'react';
import { easeOutExpo, snappySpring } from '../../config/motion';
import { usePreferences } from '../../context/PreferencesContext';
import { cn } from '../../lib/utils';
import { useSmoothScroll } from '../providers/SmoothScrollProvider';
import { MagneticButton } from '../ui/MagneticButton';

interface HeroProps {
  onOpenCommandPalette: () => void;
}

const FOCUS_PILLARS = [
  {
    icon: Smartphone,
    label: 'Local-First Web & Mobile',
    detail:
      'React 19, TypeScript, and Kotlin (Jetpack Compose) apps built for speed, offline resilience, and zero-tracker privacy.',
  },
  {
    icon: Bot,
    label: 'Agent Architecture & Backends',
    detail:
      'Java Spring Boot services, PostgreSQL/Supabase data layers, and local-first AI vaults with deterministic guardrails.',
  },
  {
    icon: Shield,
    label: 'Humane & Child-Safe Systems',
    detail:
      'Child-safe media engines, anti-streak mental health tools, and consent-first motion that protect human attention.',
  },
] as const;

const HERO_CONTAINER_VARIANTS: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.065,
      delayChildren: 0.02,
    },
  },
};

const HERO_ITEM_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: easeOutExpo,
    },
  },
};

function useIsMacPlatform(): boolean {
  const [isMac, setIsMac] = useState<boolean>(true);

  useEffect(() => {
    const source = navigator.platform || navigator.userAgent;
    setIsMac(/Mac|iPhone|iPad|iPod/i.test(source));
  }, []);

  return isMac;
}

function useHasFinePointer(): boolean {
  const [hasFinePointer, setHasFinePointer] = useState<boolean>(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setHasFinePointer(mediaQuery.matches);
    update();
    mediaQuery.addEventListener('change', update);
    return () => mediaQuery.removeEventListener('change', update);
  }, []);

  return hasFinePointer;
}

export function Hero({ onOpenCommandPalette }: HeroProps) {
  const { calmMode, toggleCalmMode } = usePreferences();
  const { scrollTo } = useSmoothScroll();
  const isMac = useIsMacPlatform();
  const hasFinePointer = useHasFinePointer();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const spotlightOpacity = useMotionValue(0);

  const isSpotlightEnabled = !calmMode && hasFinePointer;

  useEffect(() => {
    if (!isSpotlightEnabled) {
      spotlightOpacity.set(0);
    }
  }, [isSpotlightEnabled, spotlightOpacity]);

  const handleSurfacePointerMove = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      if (!isSpotlightEnabled || event.pointerType !== 'mouse') return;
      const rect = event.currentTarget.getBoundingClientRect();
      mouseX.set(event.clientX - rect.left);
      mouseY.set(event.clientY - rect.top);
      spotlightOpacity.set(1);
    },
    [isSpotlightEnabled, mouseX, mouseY, spotlightOpacity]
  );

  const handleSurfacePointerLeave = useCallback(() => {
    spotlightOpacity.set(0);
  }, [spotlightOpacity]);

  const surfaceSpotlight = useMotionTemplate`radial-gradient(520px circle at ${mouseX}px ${mouseY}px, var(--accent-safety-soft), transparent 72%)`;
  const borderSpotlight = useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, rgba(16, 185, 129, 0.32), transparent 70%)`;

  return (
    <section
      id="hero"
      className="relative mx-auto w-full max-w-5xl px-6 pt-28 pb-20 sm:pt-36 sm:pb-28"
    >
      {/* Interactive Cursor-Spotlight Hero Surface */}
      <div
        onPointerMove={handleSurfacePointerMove}
        onPointerLeave={handleSurfacePointerLeave}
        className="relative overflow-hidden rounded-3xl border border-hairline bg-surface/65 p-6 sm:p-10 md:p-12"
      >
        {/* Zero-re-render radial spotlight glow */}
        {isSpotlightEnabled && (
          <>
            <motion.div
              aria-hidden="true"
              style={{
                background: surfaceSpotlight,
                opacity: spotlightOpacity,
              }}
              className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-200 ease-out"
            />
            <motion.div
              aria-hidden="true"
              style={{
                background: borderSpotlight,
                opacity: spotlightOpacity,
                maskImage:
                  'linear-gradient(#000, #000) content-box, linear-gradient(#000, #000)',
                maskComposite: 'exclude',
                WebkitMaskComposite: 'xor',
              }}
              className="pointer-events-none absolute inset-0 z-0 rounded-3xl p-px transition-opacity duration-200 ease-out"
            />
          </>
        )}

        <motion.div
          variants={HERO_CONTAINER_VARIANTS}
          initial={calmMode ? false : 'hidden'}
          animate="visible"
          className="relative z-10 flex flex-col gap-6"
        >
          {/* Top Row: Monospace Status Pill + Live Digital Wellness Telemetry */}
          <motion.div
            variants={HERO_ITEM_VARIANTS}
            className="flex flex-wrap items-center justify-between gap-3"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-hairline bg-canvas/85 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted sm:text-[11px]">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-accent"
              />
              <span>
                HUMANE SYSTEMS • LOCAL-FIRST WEB &amp; MOBILE • AGENT
                ARCHITECTURE
              </span>
            </div>

            <motion.button
              type="button"
              onClick={toggleCalmMode}
              aria-pressed={calmMode}
              aria-label={
                calmMode
                  ? 'Calm Mode is active. Click to restore motion physics.'
                  : 'Motion physics active at 60fps. Click to enable Calm Mode.'
              }
              whileTap={calmMode ? undefined : { scale: 0.97 }}
              transition={snappySpring}
              className={cn(
                'inline-flex cursor-pointer items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] tracking-tight',
                calmMode
                  ? 'border-[#10B981]/40 bg-accent-soft text-accent'
                  : 'border-hairline bg-canvas/85 text-muted hover:border-hairline-strong hover:text-ink'
              )}
            >
              <span
                aria-hidden="true"
                className="relative flex h-2 w-2 items-center justify-center"
              >
                {!calmMode && (
                  <span className="absolute inset-0 animate-ping rounded-full bg-accent/45" />
                )}
                <span className="relative h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
              {calmMode ? (
                <ShieldCheck
                  className="h-3.5 w-3.5 shrink-0"
                  aria-hidden="true"
                />
              ) : (
                <Activity
                  className="h-3.5 w-3.5 shrink-0 text-accent"
                  aria-hidden="true"
                />
              )}
              <span>
                {calmMode
                  ? 'Calm Mode: Protected'
                  : 'Motion Physics: Active (60fps)'}
              </span>
            </motion.button>
          </motion.div>

          {/* Editorial Headline */}
          <motion.h1
            variants={HERO_ITEM_VARIANTS}
            className="max-w-3xl text-balance text-4xl font-semibold tracking-tight text-ink sm:text-5xl md:text-6xl md:leading-[1.05]"
          >
            Nejad Ihsan — building intention-driven, privacy-first software from
            child-safe media engines to local-first AI vaults.
          </motion.h1>

          {/* Concise Subheadline */}
          <motion.p
            variants={HERO_ITEM_VARIANTS}
            className="max-w-2xl text-pretty text-base leading-relaxed text-muted sm:text-lg"
          >
            Shipping across React 19 / TypeScript, Kotlin (Jetpack Compose),
            Java Spring Boot, and PostgreSQL/Supabase—crafting anti-streak
            mental health tools, curated media players, and autonomous workflows
            engineered to protect human attention rather than exploit it.
          </motion.p>

          {/* Magnetic Primary CTA + Command Palette Secondary Action */}
          <motion.div
            variants={HERO_ITEM_VARIANTS}
            className="flex flex-wrap items-center gap-3 pt-2"
          >
            <MagneticButton
              type="button"
              maxDisplacement={7}
              onClick={() => scrollTo('#work')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-canvas hover:opacity-92 transition-opacity"
            >
              <span>Explore Work</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>

            <motion.button
              type="button"
              onClick={onOpenCommandPalette}
              whileTap={calmMode ? undefined : { scale: 0.97 }}
              transition={snappySpring}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-hairline bg-canvas/85 px-4 py-2.5 font-mono text-xs text-muted hover:border-hairline-strong hover:text-ink"
            >
              <Command className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Command Palette</span>
              <kbd className="ml-0.5 inline-flex items-center rounded border border-hairline bg-surface px-1.5 py-0.5 font-mono text-[10px] leading-none text-ink/80 shadow-[0_1px_0_var(--border-subtle)]">
                {isMac ? '⌘K' : 'Ctrl K'}
              </kbd>
            </motion.button>
          </motion.div>
        </motion.div>
      </div>

      {/* Focus Pillars */}
      <motion.div
        variants={HERO_CONTAINER_VARIANTS}
        initial={calmMode ? false : 'hidden'}
        animate="visible"
        className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3"
      >
        {FOCUS_PILLARS.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <motion.div
              key={pillar.label}
              variants={HERO_ITEM_VARIANTS}
              className="rounded-2xl border border-hairline bg-surface p-5 hover:border-hairline-strong"
            >
              <div className="mb-3 flex items-center gap-2.5 text-ink">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-hairline bg-canvas text-accent">
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <h2 className="text-sm font-medium tracking-tight">
                  {pillar.label}
                </h2>
              </div>
              <p className="text-xs leading-relaxed text-muted">
                {pillar.detail}
              </p>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
````

## `src/components/sections/ProjectsBento.tsx`

````tsx
import { ArrowRight, ArrowUpRight, Lock, Shield } from 'lucide-react';
import { motion } from 'motion/react';
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
} from 'react';
import {
  gentleSpring,
  snappySpring,
  useMotionPreferences,
} from '../../config/motion';
import { cn } from '../../lib/utils';
import { CapturabicSandbox } from '../sandboxes/CapturabicSandbox';
import { IdeaMineSandbox } from '../sandboxes/IdeaMineSandbox';
import { MyRootsSandbox } from '../sandboxes/MyRootsSandbox';
import { QalbanionSandbox } from '../sandboxes/QalbanionSandbox';
import { SelectTubeSandbox } from '../sandboxes/SelectTubeSandbox';
import { GitHubIcon } from '../ui/GitHubIcon';
import {
  ProjectCaseStudyModal,
  type ProjectCaseStudy,
} from '../ui/ProjectCaseStudyModal';

type ProjectKey =
  | 'select-tube'
  | 'qalbanion'
  | 'ideamine'
  | 'myroots'
  | 'capturabic';

const CASE_STUDIES: Record<ProjectKey, ProjectCaseStudy> = {
  'select-tube': {
    id: 'select-tube',
    title: 'Select Tube',
    domain: 'Child-Safe Media Engine',
    badge: 'Kotlin · Jetpack Compose · Media3 · Room · BCrypt',
    visibility: 'Public',
    summary:
      'Intention-driven Android YouTube client that strips algorithmic feeds, Shorts, and autoplay—enforcing curated channel whitelists, 2-hour anti-impulse locks, and BCrypt-guarded Child Mode.',
    tags: ['Kotlin', 'Jetpack Compose', 'Media3', 'Room', 'BCrypt'],
    links: [
      {
        label: 'Site & APK v1.0.10',
        href: 'https://justcooking.github.io/Select-Tube',
      },
      {
        label: 'GitHub',
        href: 'https://github.com/justcooking/Select-Tube',
      },
    ],
    impact: {
      problem:
        'Mainstream video platforms optimize for watch-time via infinite recommendations and Shorts, pulling both adults and children into compulsive loops.',
      humanOutcome:
        'Restores deliberate viewing: adults face a 2-hour cooling-off lock before adding channels, while children stay strictly inside parent-approved canonical channels.',
      principles: [
        'Fail-closed channel isolation—unverified IDs are rejected by default',
        'Anti-impulse 2-hour cooling-off lock on new Adult Mode subscriptions',
        'Zero Shorts, zero algorithmic Home tab, zero autoplay rabbit holes',
        'Offline Room cache for approved channel metadata and local settings',
      ],
    },
    architecture: {
      overview:
        'Built natively in Kotlin with Jetpack Compose and Media3 ExoPlayer, backed by a local Room database that treats the approved channel list as the sole source of truth.',
      pipelineLabel: 'Channel URI -> Canonical ID Check -> Room Whitelist -> Media3 Playback',
      nodes: [
        {
          id: 'input',
          stage: 'Channel / Video Request',
          detail: 'User taps a video or requests a new channel addition in Compose UI.',
          runtime: 'Jetpack Compose',
        },
        {
          id: 'filter',
          stage: 'Canonical ID Isolation',
          detail: 'Resolves canonical channel ID and rejects Shorts or unapproved channels fail-closed.',
          runtime: 'Fail-Closed Gate',
        },
        {
          id: 'reasoning',
          stage: 'Policy & Lock Engine',
          detail: 'Verifies BCrypt parent PIN in Child Mode or enforces 2h cooling-off timer in Adult Mode.',
          runtime: 'Room + BCrypt',
        },
        {
          id: 'intervention',
          stage: 'Distraction-Free Playback',
          detail: 'Streams cleanly via Media3 with zero up-next recommendation overlays.',
          runtime: 'Media3',
        },
      ],
      invariants: [
        'Parent PINs are never stored in plaintext—hashed locally with salted BCrypt.',
        'If canonical channel verification fails or times out, playback is denied fail-closed.',
        'Shorts endpoints and recommendation shelves are omitted from the UI graph entirely.',
      ],
    },
    security: {
      overview:
        'Designed for child safety without cloud accounts or telemetry—all whitelists, PIN hashes, and cooling-off timestamps remain strictly on-device.',
      tradeoffs: [
        {
          title: 'Fail-Closed Canonical Channel Verification',
          decision:
            'Rejects any video whose canonical channel ID cannot be matched against the local Room whitelist, even if a handle or share link looks legitimate.',
          guarantee: 'Zero Whitelist Escape',
        },
        {
          title: 'Local BCrypt Parent Lock vs. Cloud Parental Accounts',
          decision:
            'Eliminates family account creation and server-side tracking by hashing the parent PIN on-device with BCrypt.',
          guarantee: 'Zero PII Collection',
        },
        {
          title: '2-Hour Cooling-Off Friction in Adult Mode',
          decision:
            'Deliberately adds reversible time friction to channel additions instead of relying on willpower alone.',
          guarantee: 'Anti-Impulse Guardrail',
        },
      ],
    },
  },
  qalbanion: {
    id: 'qalbanion',
    title: 'Qalbanion — "A companion for your heart"',
    domain: 'Anti-Streak Mental Health',
    badge: 'TypeScript · Offline-First · Quiet Cloud Sync',
    visibility: 'Public',
    summary:
      'Calm, offline-first personal reflection companion engineered with keystroke local autosave, zero streaks, zero guilt nudges, and strict entry-by-entry opt-in AI boundaries.',
    tags: ['TypeScript', 'Offline-First', 'Quiet Cloud Sync', 'Opt-In AI'],
    links: [
      { label: 'Live App', href: 'https://qalbanion.vercel.app' },
      { label: 'GitHub', href: 'https://github.com/justcooking/Qalbanion' },
    ],
    impact: {
      problem:
        'Most journaling and wellness apps borrow gamified streak counters and push-notification guilt loops that increase anxiety when users miss a day.',
      humanOutcome:
        'Provides a quiet, instant-open space that saves every keystroke locally and only invokes AI theme reflection when the user explicitly clicks opt-in.',
      principles: [
        'Zero streak counters, zero missed-day badges, zero retention dark patterns',
        'Instant local keystroke persistence so thoughts are never lost offline',
        'Entry-by-entry opt-in AI: nothing is analyzed in the background',
        'Quiet optional cloud sync that stays invisible during writing',
      ],
    },
    architecture: {
      overview:
        'Local storage is the primary write path so typing stays synchronous and 60fps; optional cloud sync and explicit AI theme extraction run only on deliberate user boundaries.',
      pipelineLabel: 'Keystroke -> Local Store -> Explicit Consent Gate -> Quiet Sync / Theme',
      nodes: [
        {
          id: 'input',
          stage: 'Keystroke Capture',
          detail: 'Writes directly to local browser state with debounced durable storage.',
          runtime: 'Local-First',
        },
        {
          id: 'filter',
          stage: 'Zero-Background Boundary',
          detail: 'Blocks automatic AI calls or sentiment scraping on saved entries.',
          runtime: 'Strict Opt-In',
        },
        {
          id: 'reasoning',
          stage: 'On-Demand Theme Pass',
          detail: 'Triggered only when the user explicitly taps Extract Theme on a single entry.',
          runtime: 'User-Initiated',
        },
        {
          id: 'intervention',
          stage: 'Calm Reflection Surface',
          detail: 'Surfaces a single gentle theme tag without scores, streaks, or nagging.',
          runtime: 'Humane UI',
        },
      ],
      invariants: [
        'Unconsented entries never leave the device for AI inference.',
        'Core writing and reading flows work 100% offline with zero degraded UI.',
        'No behavioral streak state exists in the schema.',
      ],
    },
    security: {
      overview:
        'Emotional reflections are among the most sensitive data a person writes; Qalbanion enforces an explicit per-entry consent boundary before any external processing.',
      tradeoffs: [
        {
          title: 'Entry-by-Entry Opt-In AI vs. Automatic Insights',
          decision:
            'Refuses background batch summarization across journals so users decide which individual reflections, if any, are ever processed.',
          guarantee: 'Explicit Consent Boundary',
        },
        {
          title: 'Local-First Persistence vs. Server-Required Drafts',
          decision:
            'Keeps the primary scratchpad local so the app remains usable without login friction or network dependency.',
          guarantee: 'Offline Autonomy',
        },
      ],
    },
  },
  ideamine: {
    id: 'ideamine',
    title: 'IdeaMine — Personal Idea Vault',
    domain: 'Local-First AI Knowledge Vault',
    badge: 'React 19 · Tailwind v4 · Supabase RLS & Edge Functions · Gemini',
    visibility: 'Private Repo',
    summary:
      'High-speed personal idea vault combining Supabase Row-Level Security, Edge Functions, and hybrid local fuzzy recall + Gemini semantic linking.',
    tags: [
      'React 19',
      'Tailwind v4',
      'Supabase RLS',
      'Edge Functions',
      'Gemini',
    ],
    links: [{ label: 'Live App', href: 'https://ideamine-iota.vercel.app' }],
    impact: {
      problem:
        'Fleeting engineering and product ideas scatter across chat drafts and notes apps, losing semantic connections between related concepts over time.',
      humanOutcome:
        'Captures ideas in milliseconds with local fuzzy recall while surfacing latent cross-note links via secure Edge Functions.',
      principles: [
        'Instant local fuzzy filtering before any remote semantic query completes',
        'Strict Supabase Row-Level Security isolating every user vault at the DB layer',
        'API keys and Gemini prompts sealed inside Supabase Edge Functions',
        'Keyboard-first capture and graph exploration with minimal visual noise',
      ],
    },
    architecture: {
      overview:
        'Pairs a fast client-side fuzzy index with Supabase PostgreSQL (RLS-enforced) and Edge Functions that orchestrate Gemini semantic linking without exposing secrets.',
      pipelineLabel: 'Note Input -> Local Fuzzy Index -> RLS Edge Function -> Semantic Graph',
      nodes: [
        {
          id: 'input',
          stage: 'Rapid Capture',
          detail: 'Captures raw idea snippets in React 19 with immediate optimistic UI.',
          runtime: 'React 19',
        },
        {
          id: 'filter',
          stage: 'Local Fuzzy Recall',
          detail: 'Runs instant client-side lexical matching for zero-latency retrieval.',
          runtime: 'In-Memory',
        },
        {
          id: 'reasoning',
          stage: 'Edge Semantic Linking',
          detail: 'Supabase Edge Function invokes Gemini to score conceptual neighbors.',
          runtime: 'Edge + Gemini',
        },
        {
          id: 'intervention',
          stage: 'Connected Vault UI',
          detail: 'Illuminates related nodes and confidence scores inside the workspace.',
          runtime: 'RLS Scoped',
        },
      ],
      invariants: [
        'Every database query is constrained by auth.uid() via PostgreSQL RLS policies.',
        'Gemini API credentials exist exclusively in Edge Function environment secrets.',
        'Local fuzzy search continues working even if the semantic Edge Function is offline.',
      ],
    },
    security: {
      overview:
        'Defense-in-depth between client UX and database storage: client code never holds model keys and cannot query across tenant boundaries.',
      tradeoffs: [
        {
          title: 'Hybrid Local Fuzzy + Edge Semantic Search',
          decision:
            'Serves instant local matches immediately and layers Edge Function semantic results asynchronously, avoiding sluggish search spinners.',
          guarantee: 'Sub-20ms Perceived Recall',
        },
        {
          title: 'Database-Enforced RLS vs. App-Layer Auth Checks',
          decision:
            'Pushes authorization into PostgreSQL Row-Level Security policies so even a buggy client query cannot leak another user’s vault.',
          guarantee: 'Strict Tenant Isolation',
        },
      ],
    },
  },
  myroots: {
    id: 'myroots',
    title: 'MyRoots — Directed Multigraph Genealogy',
    domain: 'Graph Data Engineering',
    badge: 'TypeScript · React Flow · Dagre · PostgreSQL Recursive Triggers',
    visibility: 'Private Repo',
    summary:
      'Mathematically sound family-tree engine modeling kinship as a directed acyclic multigraph with automatic Dagre layout, Lowest Common Ancestor (LCA) kinship resolution, and PostgreSQL cycle-prevention triggers.',
    tags: [
      'TypeScript',
      'React Flow',
      'Dagre',
      'PostgreSQL Recursive Triggers',
    ],
    impact: {
      problem:
        'Standard tree structures break on complex real-world lineages (remarriages, pedigree collapse, multi-branch ancestry) and allow corrupt circular parent links.',
      humanOutcome:
        'Lets families map nuanced multi-generational lineages with instant canonical kinship degree lookup and database-level structural integrity.',
      principles: [
        'Directed multigraph schema supporting complex multi-parent and cousin lineages',
        'Lowest Common Ancestor (LCA) computation for exact canonical kinship degrees',
        'Database-enforced acyclicity via recursive PostgreSQL CTE triggers',
        'Clean hierarchical readability via Dagre layout inside React Flow',
      ],
    },
    architecture: {
      overview:
        'Combines a React Flow + Dagre interactive canvas with a PostgreSQL graph schema guarded by recursive triggers that reject ancestry cycles before commit.',
      pipelineLabel: 'Edge Mutation -> Recursive Cycle Trigger -> Dagre Layout -> LCA Kinship UI',
      nodes: [
        {
          id: 'input',
          stage: 'Lineage Mutation',
          detail: 'User links two family nodes or selects a pair to inspect kinship.',
          runtime: 'React Flow',
        },
        {
          id: 'filter',
          stage: 'Recursive Cycle Trigger',
          detail: 'PostgreSQL BEFORE INSERT/UPDATE CTE walks ancestors to block loops.',
          runtime: 'PostgreSQL',
        },
        {
          id: 'reasoning',
          stage: 'LCA & Degree Solver',
          detail: 'Computes shortest ancestor paths to derive canonical relationship degree.',
          runtime: 'TypeScript DAG',
        },
        {
          id: 'intervention',
          stage: 'Dagre Multigraph View',
          detail: 'Renders crisp generational ranks and highlights the connecting path.',
          runtime: 'Dagre Canvas',
        },
      ],
      invariants: [
        'No node can ever become its own ancestor—enforced atomically in PostgreSQL.',
        'LCA kinship calculations handle multiple common ancestors deterministically.',
        'Layout coordinates recompute cleanly without overlapping sibling ranks.',
      ],
    },
    security: {
      overview:
        'Genealogy records contain sensitive living-family PII; structural invariants are enforced at the database layer rather than trusting client-side validation.',
      tradeoffs: [
        {
          title: 'PostgreSQL Recursive Triggers vs. Client-Only Validation',
          decision:
            'Accepts a small write-time CTE traversal cost in PostgreSQL to guarantee graph acyclicity across every API client and migration.',
          guarantee: 'Mathematically Acyclic DB',
        },
        {
          title: 'Private Repository & Controlled Walkthroughs',
          decision:
            'Keeps family-domain schemas and test fixtures private while demonstrating the core LCA graph solver interactively.',
          guarantee: 'Data Minimization',
        },
      ],
    },
  },
  capturabic: {
    id: 'capturabic',
    title: 'Capturabic — Local-First Video Language Lab',
    domain: 'Browser Extension & Spaced Repetition',
    badge: 'Manifest V3 · WXT · React · IndexedDB · ts-fsrs',
    visibility: 'Private Repo',
    summary:
      'Manifest V3 browser extension turning Arabic YouTube videos into an interactive immersion lab with clickable morphological breakdowns, root/lemma lookup, and local IndexedDB FSRS spaced repetition.',
    tags: ['Manifest V3', 'WXT', 'React', 'IndexedDB', 'ts-fsrs'],
    impact: {
      problem:
        'Arabic learners watching native video content constantly lose flow switching between YouTube, root dictionaries, and external flashcard apps.',
      humanOutcome:
        'Overlays interactive bilingual captions directly on video playback—one click reveals root, lemma, and POS, and schedules review locally with FSRS.',
      principles: [
        'Zero-friction immersion: morphological lookup inside the video player',
        'Local-first IndexedDB flashcard deck powered by ts-fsrs scheduling',
        'Manifest V3 isolated content-script UI with zero page style leakage',
        'Works without creating an external account or syncing watch history',
      ],
    },
    architecture: {
      overview:
        'Built with WXT and React on Manifest V3, injecting a Shadow DOM caption overlay that tokenizes Arabic subtitles and persists review cards directly into IndexedDB via ts-fsrs.',
      pipelineLabel: 'Caption Track -> Arabic Tokenizer -> Morphology Lookup -> IndexedDB FSRS',
      nodes: [
        {
          id: 'input',
          stage: 'Caption Stream',
          detail: 'Intercepts active YouTube subtitle cues inside the MV3 content script.',
          runtime: 'WXT MV3',
        },
        {
          id: 'filter',
          stage: 'RTL Token Boundary',
          detail: 'Segments Arabic surface forms while preserving diacritics and punctuation.',
          runtime: 'Local Parser',
        },
        {
          id: 'reasoning',
          stage: 'Morphology & FSRS Engine',
          detail: 'Resolves root, lemma, and POS, then calculates optimal next review interval.',
          runtime: 'ts-fsrs',
        },
        {
          id: 'intervention',
          stage: 'Shadow DOM Overlay',
          detail: 'Renders interactive chips and saves cards straight to IndexedDB.',
          runtime: 'IndexedDB',
        },
      ],
      invariants: [
        'Watch history and saved vocabulary stay strictly inside browser IndexedDB.',
        'Shadow DOM isolation prevents YouTube CSS updates from breaking extension UI.',
        'FSRS intervals compute deterministically client-side with zero cloud dependency.',
      ],
    },
    security: {
      overview:
        'Minimal Manifest V3 host permissions scoped strictly to video playback pages—zero analytics, zero remote history logging.',
      tradeoffs: [
        {
          title: 'IndexedDB + ts-fsrs vs. Cloud Flashcard Sync',
          decision:
            'Stores all decks and review logs locally in IndexedDB so lookup and scheduling are instantaneous and private by default.',
          guarantee: 'Zero Watch-History Tracking',
        },
        {
          title: 'Strict MV3 Content-Script Isolation',
          decision:
            'Mounts React UI inside an encapsulated Shadow Root instead of mutating host DOM styles globally.',
          guarantee: 'Zero Host Leakage',
        },
      ],
    },
  },
};

interface ArchiveSystem {
  name: string;
  visibility: 'Public' | 'Private';
  summary: string;
  stack: string;
  liveUrl?: string;
  githubUrl?: string;
}

const MORE_SHIPPED_SYSTEMS: readonly ArchiveSystem[] = [
  {
    name: 'PillRem',
    visibility: 'Public',
    summary:
      'Clinical offline medication tracker with exact AlarmManager scheduling, strict WCAG AAA Clinical Blue contrast, and automated GitHub Actions APK releases.',
    stack: 'Kotlin · Jetpack Compose · AlarmManager · WCAG AAA',
    githubUrl: 'https://github.com/justcooking/PillRem',
  },
  {
    name: 'Ihsanify',
    visibility: 'Private',
    summary:
      'Prayer-anchored daily planner featuring adhan-js calculations, IndexedDB offline state, Google Calendar REST sync, and single-key shortcuts (1–5, T, L).',
    stack: 'React 19 · adhan-js · IndexedDB · Google Calendar API',
    liveUrl: 'https://ihsanify.vercel.app',
  },
  {
    name: 'Hilm Radio',
    visibility: 'Private',
    summary:
      'Distraction-free minimal retro web radio powered by a Java Spring Boot + NewPipeExtractor + SQLite audio proxy bundled with React into a single executable JAR.',
    stack: 'Java Spring Boot · NewPipeExtractor · SQLite · React',
  },
  {
    name: 'Hifz Journal',
    visibility: 'Public',
    summary:
      '114-surah spaced revision queue with overdue tracker and daily activity heatmap.',
    stack: 'JavaScript · Spaced Revision · Activity Heatmap',
    liveUrl: 'https://quran-journal.vercel.app',
    githubUrl: 'https://github.com/justcooking/Quran-Journal',
  },
] as const;

interface SpecTriggerButtonProps {
  projectTitle: string;
  calmMode: boolean;
  onClick: () => void;
}

function SpecTriggerButton({
  projectTitle,
  calmMode,
  onClick,
}: SpecTriggerButtonProps) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label={`Read architecture spec for ${projectTitle}`}
      whileTap={calmMode ? undefined : { scale: 0.97 }}
      transition={snappySpring}
      className="group/spec inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-hairline-strong bg-canvas px-3 py-1 font-mono text-[11px] text-ink hover:border-accent/60 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
    >
      <span>Read Architecture Spec</span>
      <ArrowRight
        className={cn(
          'h-3 w-3',
          !calmMode &&
            'transition-transform duration-150 ease-out group-hover/spec:translate-x-0.5'
        )}
        aria-hidden="true"
      />
    </motion.button>
  );
}

export function ProjectsBento() {
  const { fadeInUp, calmMode } = useMotionPreferences();
  const gridRef = useRef<HTMLDivElement | null>(null);
  const [hasFinePointer, setHasFinePointer] = useState<boolean>(false);
  const [selectedProject, setSelectedProject] =
    useState<ProjectCaseStudy | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setHasFinePointer(mediaQuery.matches);
    update();
    mediaQuery.addEventListener('change', update);
    return () => mediaQuery.removeEventListener('change', update);
  }, []);

  const isBorderGlowActive = !calmMode && hasFinePointer;

  const handleGridMouseMove = useCallback(
    (event: MouseEvent<HTMLDivElement>) => {
      if (!isBorderGlowActive || !gridRef.current) return;
      const cards = gridRef.current.querySelectorAll<HTMLElement>(
        '[data-bento-card="true"]'
      );

      cards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mouse-x', `${event.clientX - rect.left}px`);
        card.style.setProperty('--mouse-y', `${event.clientY - rect.top}px`);
      });
    },
    [isBorderGlowActive]
  );

  const handleGridMouseLeave = useCallback(() => {
    if (!gridRef.current) return;
    const cards = gridRef.current.querySelectorAll<HTMLElement>(
      '[data-bento-card="true"]'
    );

    cards.forEach((card) => {
      card.style.setProperty('--mouse-x', '-999px');
      card.style.setProperty('--mouse-y', '-999px');
    });
  }, []);

  const borderGlowStyle = {
    background:
      'radial-gradient(320px circle at var(--mouse-x, -999px) var(--mouse-y, -999px), rgba(16, 185, 129, 0.45), transparent 65%)',
    maskImage:
      'linear-gradient(#000, #000) content-box, linear-gradient(#000, #000)',
    maskComposite: 'exclude',
    WebkitMaskComposite: 'xor',
  } as const;

  const selectTube = CASE_STUDIES['select-tube'];
  const qalbanion = CASE_STUDIES.qalbanion;
  const ideamine = CASE_STUDIES.ideamine;
  const myroots = CASE_STUDIES.myroots;
  const capturabic = CASE_STUDIES.capturabic;

  return (
    <section
      id="work"
      className="mx-auto w-full max-w-5xl px-6 py-16 sm:py-24"
    >
      <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-accent">
            02 / Shipped Systems &amp; Sandboxes
          </p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Flagship Engineering Work
          </h2>
        </div>
        <p className="max-w-sm text-xs leading-relaxed text-muted">
          Real shipped apps and interactive architecture demos—test each
          mechanism inline or open the full system spec.
        </p>
      </div>

      {/* 6-column desktop Bento (Hero 2-col span, 3x 1-col row, Wide 2-col span) */}
      <div
        ref={gridRef}
        onMouseMove={handleGridMouseMove}
        onMouseLeave={handleGridMouseLeave}
        className="group/bento grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6"
      >
        {/* 1. Select Tube (2-Column Hero Span) */}
        <motion.article
          data-bento-card="true"
          layoutId={calmMode ? undefined : `card-container-${selectTube.id}`}
          initial={calmMode ? false : fadeInUp.initial}
          whileInView={fadeInUp.animate}
          viewport={{ once: true, amount: 0.15 }}
          transition={calmMode ? fadeInUp.transition : gentleSpring}
          className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-hairline bg-surface p-6 md:col-span-2 lg:col-span-6"
        >
          {isBorderGlowActive && (
            <div
              aria-hidden="true"
              style={borderGlowStyle}
              className="pointer-events-none absolute inset-0 z-10 rounded-2xl p-px opacity-0 transition-opacity duration-200 group-hover/bento:opacity-100"
            />
          )}

          <div className="relative z-0">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/35 bg-accent-soft px-2.5 py-0.5 font-mono text-[10px] font-medium text-accent">
                  <Shield className="h-3 w-3" aria-hidden="true" />
                  <span>{selectTube.visibility}</span>
                </span>
                <span className="font-mono text-[11px] text-muted">
                  {selectTube.badge}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href="https://justcooking.github.io/Select-Tube"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-hairline bg-canvas px-2.5 py-1 font-mono text-[10px] text-ink hover:border-accent/60 hover:text-accent"
                >
                  <span>Site &amp; APK v1.0.10</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
                <a
                  href="https://github.com/justcooking/Select-Tube"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-canvas px-2.5 py-1 font-mono text-[10px] text-muted hover:border-hairline-strong hover:text-ink"
                >
                  <GitHubIcon className="h-3 w-3" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>

            <motion.h3
              layoutId={calmMode ? undefined : `card-title-${selectTube.id}`}
              className="mt-3 text-xl font-semibold tracking-tight text-ink"
            >
              {selectTube.title}
            </motion.h3>
            <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-muted">
              {selectTube.summary}
            </p>

            <SelectTubeSandbox />
          </div>

          <div className="relative z-0 mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
            <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
              {selectTube.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-md border border-hairline bg-canvas px-2 py-0.5 font-mono text-[11px] text-muted"
                >
                  {tag}
                </li>
              ))}
            </ul>

            <SpecTriggerButton
              projectTitle={selectTube.title}
              calmMode={calmMode}
              onClick={() => setSelectedProject(selectTube)}
            />
          </div>
        </motion.article>

        {/* 2. Qalbanion (1-Column) */}
        <motion.article
          data-bento-card="true"
          layoutId={calmMode ? undefined : `card-container-${qalbanion.id}`}
          initial={calmMode ? false : fadeInUp.initial}
          whileInView={fadeInUp.animate}
          viewport={{ once: true, amount: 0.15 }}
          transition={
            calmMode ? fadeInUp.transition : { ...gentleSpring, delay: 0.03 }
          }
          className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-hairline bg-surface p-5 md:col-span-1 lg:col-span-2"
        >
          {isBorderGlowActive && (
            <div
              aria-hidden="true"
              style={borderGlowStyle}
              className="pointer-events-none absolute inset-0 z-10 rounded-2xl p-px opacity-0 transition-opacity duration-200 group-hover/bento:opacity-100"
            />
          )}

          <div className="relative z-0 flex flex-1 flex-col">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-full border border-accent/35 bg-accent-soft px-2 py-0.5 font-mono text-[10px] font-medium text-accent">
                {qalbanion.visibility}
              </span>
              <div className="flex items-center gap-1.5">
                <a
                  href="https://qalbanion.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-hairline bg-canvas px-2 py-0.5 font-mono text-[10px] text-ink hover:border-accent/60 hover:text-accent"
                >
                  <span>Live App</span>
                  <ArrowUpRight className="h-2.5 w-2.5" aria-hidden="true" />
                </a>
                <a
                  href="https://github.com/justcooking/Qalbanion"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Qalbanion GitHub repository"
                  className="inline-flex items-center gap-1 rounded-full border border-hairline bg-canvas px-2 py-0.5 font-mono text-[10px] text-muted hover:border-hairline-strong hover:text-ink"
                >
                  <GitHubIcon className="h-2.5 w-2.5" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>

            <motion.h3
              layoutId={calmMode ? undefined : `card-title-${qalbanion.id}`}
              className="mt-3 text-base font-semibold tracking-tight text-ink"
            >
              {qalbanion.title}
            </motion.h3>
            <p className="mt-1 font-mono text-[10px] text-muted">
              {qalbanion.badge}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-muted">
              {qalbanion.summary}
            </p>

            <QalbanionSandbox />
          </div>

          <div className="relative z-0 mt-4 flex items-center justify-end border-t border-hairline pt-3.5">
            <SpecTriggerButton
              projectTitle={qalbanion.title}
              calmMode={calmMode}
              onClick={() => setSelectedProject(qalbanion)}
            />
          </div>
        </motion.article>

        {/* 3. IdeaMine (1-Column) */}
        <motion.article
          data-bento-card="true"
          layoutId={calmMode ? undefined : `card-container-${ideamine.id}`}
          initial={calmMode ? false : fadeInUp.initial}
          whileInView={fadeInUp.animate}
          viewport={{ once: true, amount: 0.15 }}
          transition={
            calmMode ? fadeInUp.transition : { ...gentleSpring, delay: 0.06 }
          }
          className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-hairline bg-surface p-5 md:col-span-1 lg:col-span-2"
        >
          {isBorderGlowActive && (
            <div
              aria-hidden="true"
              style={borderGlowStyle}
              className="pointer-events-none absolute inset-0 z-10 rounded-2xl p-px opacity-0 transition-opacity duration-200 group-hover/bento:opacity-100"
            />
          )}

          <div className="relative z-0 flex flex-1 flex-col">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 rounded-full border border-hairline bg-canvas px-2 py-0.5 font-mono text-[10px] text-muted">
                <Lock className="h-2.5 w-2.5" aria-hidden="true" />
                <span>{ideamine.visibility}</span>
              </span>
              <a
                href="https://ideamine-iota.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-hairline bg-canvas px-2 py-0.5 font-mono text-[10px] text-ink hover:border-accent/60 hover:text-accent"
              >
                <span>Live App</span>
                <ArrowUpRight className="h-2.5 w-2.5" aria-hidden="true" />
              </a>
            </div>

            <motion.h3
              layoutId={calmMode ? undefined : `card-title-${ideamine.id}`}
              className="mt-3 text-base font-semibold tracking-tight text-ink"
            >
              {ideamine.title}
            </motion.h3>
            <p className="mt-1 font-mono text-[10px] text-muted">
              {ideamine.badge}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-muted">
              {ideamine.summary}
            </p>

            <IdeaMineSandbox />
          </div>

          <div className="relative z-0 mt-4 flex items-center justify-end border-t border-hairline pt-3.5">
            <SpecTriggerButton
              projectTitle={ideamine.title}
              calmMode={calmMode}
              onClick={() => setSelectedProject(ideamine)}
            />
          </div>
        </motion.article>

        {/* 4. MyRoots (1-Column) */}
        <motion.article
          data-bento-card="true"
          layoutId={calmMode ? undefined : `card-container-${myroots.id}`}
          initial={calmMode ? false : fadeInUp.initial}
          whileInView={fadeInUp.animate}
          viewport={{ once: true, amount: 0.15 }}
          transition={
            calmMode ? fadeInUp.transition : { ...gentleSpring, delay: 0.09 }
          }
          className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-hairline bg-surface p-5 md:col-span-2 lg:col-span-2"
        >
          {isBorderGlowActive && (
            <div
              aria-hidden="true"
              style={borderGlowStyle}
              className="pointer-events-none absolute inset-0 z-10 rounded-2xl p-px opacity-0 transition-opacity duration-200 group-hover/bento:opacity-100"
            />
          )}

          <div className="relative z-0 flex flex-1 flex-col">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 rounded-full border border-hairline bg-canvas px-2 py-0.5 font-mono text-[10px] text-muted">
                <Lock className="h-2.5 w-2.5" aria-hidden="true" />
                <span>{myroots.visibility}</span>
              </span>
              <span className="font-mono text-[10px] text-muted">
                Walkthrough on request
              </span>
            </div>

            <motion.h3
              layoutId={calmMode ? undefined : `card-title-${myroots.id}`}
              className="mt-3 text-base font-semibold tracking-tight text-ink"
            >
              {myroots.title}
            </motion.h3>
            <p className="mt-1 font-mono text-[10px] text-muted">
              {myroots.badge}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-muted">
              {myroots.summary}
            </p>

            <MyRootsSandbox />
          </div>

          <div className="relative z-0 mt-4 flex items-center justify-end border-t border-hairline pt-3.5">
            <SpecTriggerButton
              projectTitle={myroots.title}
              calmMode={calmMode}
              onClick={() => setSelectedProject(myroots)}
            />
          </div>
        </motion.article>

        {/* 5. Capturabic (2-Column Wide Span) */}
        <motion.article
          data-bento-card="true"
          layoutId={calmMode ? undefined : `card-container-${capturabic.id}`}
          initial={calmMode ? false : fadeInUp.initial}
          whileInView={fadeInUp.animate}
          viewport={{ once: true, amount: 0.15 }}
          transition={
            calmMode ? fadeInUp.transition : { ...gentleSpring, delay: 0.05 }
          }
          className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-hairline bg-surface p-6 md:col-span-2 lg:col-span-6"
        >
          {isBorderGlowActive && (
            <div
              aria-hidden="true"
              style={borderGlowStyle}
              className="pointer-events-none absolute inset-0 z-10 rounded-2xl p-px opacity-0 transition-opacity duration-200 group-hover/bento:opacity-100"
            />
          )}

          <div className="relative z-0">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full border border-hairline bg-canvas px-2.5 py-0.5 font-mono text-[10px] text-muted">
                  <Lock className="h-3 w-3" aria-hidden="true" />
                  <span>{capturabic.visibility}</span>
                </span>
                <span className="font-mono text-[11px] text-muted">
                  {capturabic.badge}
                </span>
              </div>
              <span className="rounded-full border border-hairline bg-canvas px-2.5 py-0.5 font-mono text-[10px] text-accent">
                Local-First Immersion Lab
              </span>
            </div>

            <motion.h3
              layoutId={calmMode ? undefined : `card-title-${capturabic.id}`}
              className="mt-3 text-xl font-semibold tracking-tight text-ink"
            >
              {capturabic.title}
            </motion.h3>
            <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-muted">
              {capturabic.summary}
            </p>

            <CapturabicSandbox />
          </div>

          <div className="relative z-0 mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
            <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
              {capturabic.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-md border border-hairline bg-canvas px-2 py-0.5 font-mono text-[11px] text-muted"
                >
                  {tag}
                </li>
              ))}
            </ul>

            <SpecTriggerButton
              projectTitle={capturabic.title}
              calmMode={calmMode}
              onClick={() => setSelectedProject(capturabic)}
            />
          </div>
        </motion.article>
      </div>

      {/* Compact "More Shipped Systems" Monospace Archive */}
      <div className="mt-12 rounded-2xl border border-hairline bg-surface/65 p-5 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-3">
          <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-ink">
            More Shipped Systems
          </h3>
          <span className="font-mono text-[10px] text-muted">
            Production Archive · Public &amp; Private Builds
          </span>
        </div>

        <ul className="divide-y divide-hairline">
          {MORE_SHIPPED_SYSTEMS.map((system) => (
            <li
              key={system.name}
              className="flex flex-col gap-2 py-3.5 first:pt-1 last:pb-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
            >
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-semibold text-ink">
                    {system.name}
                  </span>
                  <span
                    className={cn(
                      'rounded-full border px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider',
                      system.visibility === 'Public'
                        ? 'border-accent/35 bg-accent-soft text-accent'
                        : 'border-hairline bg-canvas text-muted'
                    )}
                  >
                    {system.visibility}
                  </span>
                  <span className="font-mono text-[10px] text-muted">
                    {system.stack}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-muted">
                  {system.summary}
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-2">
                {system.liveUrl && (
                  <a
                    href={system.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-hairline bg-canvas px-2.5 py-1 font-mono text-[10px] text-ink hover:border-accent/60 hover:text-accent"
                  >
                    <span>Live</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                )}
                {system.githubUrl && (
                  <a
                    href={system.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-canvas px-2.5 py-1 font-mono text-[10px] text-muted hover:border-hairline-strong hover:text-ink"
                  >
                    <GitHubIcon className="h-3 w-3" />
                    <span>GitHub</span>
                  </a>
                )}
                {!system.liveUrl && !system.githubUrl && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-hairline bg-canvas px-2.5 py-1 font-mono text-[10px] text-muted">
                    <Lock className="h-2.5 w-2.5" aria-hidden="true" />
                    <span>Private Build</span>
                  </span>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>

      <ProjectCaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
````

## `src/components/ui/CommandPalette.tsx`

````tsx
import { Command } from 'cmdk';
import {
  ArrowUpRight,
  CalendarCheck2,
  Check,
  Compass,
  Copy,
  Heart,
  Layers,
  Mail,
  Moon,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Sun,
  Terminal,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { easeOutExpo } from '../../config/motion';
import { usePreferences } from '../../context/PreferencesContext';
import { cn } from '../../lib/utils';
import { useSmoothScroll } from '../providers/SmoothScrollProvider';
import { GitHubIcon } from './GitHubIcon';

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const CONTACT_EMAIL = 'hello@nejadihsan.me';

const EXTERNAL_LINKS = {
  qalbanion: 'https://qalbanion.vercel.app',
  ideamine: 'https://ideamine-iota.vercel.app',
  ihsanify: 'https://ihsanify.vercel.app',
  selectTube: 'https://justcooking.github.io/Select-Tube',
  github: 'https://github.com/justcooking',
} as const;

const CALM_PALETTE_TRANSITION = {
  duration: 0.08,
  ease: 'easeOut',
} as const;

const STANDARD_PALETTE_TRANSITION = {
  duration: 0.14,
  ease: easeOutExpo,
} as const;

export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const { theme, setTheme, calmMode, toggleCalmMode } = usePreferences();
  const { scrollTo } = useSmoothScroll();
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);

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
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      window.location.href = `mailto:${CONTACT_EMAIL}`;
    }
  }, []);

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
                  placeholder="Type a command, app, or section..."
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
                  heading="Navigation"
                  className="mt-1 px-2 py-1.5 font-mono text-[11px] uppercase tracking-wider text-muted"
                >
                  <CommandItem
                    calmMode={calmMode}
                    onSelect={() => handleNavigate('#hero')}
                    icon={<Compass className="h-4 w-4" />}
                    label="Overview & Focus"
                    shortcut="01"
                  />
                  <CommandItem
                    calmMode={calmMode}
                    onSelect={() => handleNavigate('#work')}
                    icon={<Layers className="h-4 w-4" />}
                    label="Projects & Interactive Sandboxes"
                    shortcut="02"
                  />
                  <CommandItem
                    calmMode={calmMode}
                    onSelect={() => handleNavigate('#telemetry')}
                    icon={<Terminal className="h-4 w-4" />}
                    label="Telemetry & Ethos"
                    shortcut="03"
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
                  heading="Connect"
                  className="mt-1 px-2 py-1.5 font-mono text-[11px] uppercase tracking-wider text-muted"
                >
                  <CommandItem
                    calmMode={calmMode}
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
          'pointer-events-none absolute bottom-1.5 left-0 top-1.5 w-[2px] rounded-full bg-[#10B981] opacity-0',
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
        <kbd className="rounded border border-hairline bg-canvas/70 px-1.5 py-0.5 font-mono text-[10px] leading-none text-muted">
          {shortcut}
        </kbd>
      )}
      {trailing}
    </Command.Item>
  );
}
````

## `src/components/ui/GitHubIcon.tsx`

````tsx
export function GitHubIcon({ className = 'h-3.5 w-3.5' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}
````

## `src/components/ui/MagneticButton.tsx`

````tsx
import {
  motion,
  useMotionValue,
  useSpring,
  type HTMLMotionProps,
} from 'motion/react';
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent,
} from 'react';
import { usePreferences } from '../../context/PreferencesContext';

export interface MagneticButtonProps extends HTMLMotionProps<'button'> {
  /** Maximum magnetic pull in pixels along either axis (default: 7) */
  maxDisplacement?: number;
}

const MAGNETIC_SPRING = {
  stiffness: 350,
  damping: 25,
  mass: 0.6,
} as const;

const TAP_SPRING = {
  type: 'spring',
  stiffness: 420,
  damping: 30,
  mass: 0.7,
} as const;

export function MagneticButton({
  maxDisplacement = 7,
  onPointerMove,
  onPointerLeave,
  style,
  children,
  disabled,
  ...props
}: MagneticButtonProps) {
  const { calmMode } = usePreferences();
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const [hasFinePointer, setHasFinePointer] = useState<boolean>(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, MAGNETIC_SPRING);
  const springY = useSpring(rawY, MAGNETIC_SPRING);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setHasFinePointer(mediaQuery.matches);
    update();
    mediaQuery.addEventListener('change', update);
    return () => mediaQuery.removeEventListener('change', update);
  }, []);

  const isMagneticActive = !calmMode && hasFinePointer && !disabled;

  useEffect(() => {
    if (!isMagneticActive) {
      rawX.set(0);
      rawY.set(0);
    }
  }, [isMagneticActive, rawX, rawY]);

  const handlePointerMove = useCallback(
    (event: PointerEvent<HTMLButtonElement>) => {
      onPointerMove?.(event);

      if (!isMagneticActive || event.pointerType !== 'mouse') return;
      const element = buttonRef.current;
      if (!element) return;

      const rect = element.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const relX = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const relY = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);

      const clampedX = Math.max(-1, Math.min(1, relX));
      const clampedY = Math.max(-1, Math.min(1, relY));

      rawX.set(clampedX * maxDisplacement);
      rawY.set(clampedY * maxDisplacement);
    },
    [isMagneticActive, maxDisplacement, onPointerMove, rawX, rawY]
  );

  const handlePointerLeave = useCallback(
    (event: PointerEvent<HTMLButtonElement>) => {
      onPointerLeave?.(event);
      rawX.set(0);
      rawY.set(0);
    },
    [onPointerLeave, rawX, rawY]
  );

  return (
    <motion.button
      ref={buttonRef}
      disabled={disabled}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      whileTap={isMagneticActive ? { scale: 0.97 } : undefined}
      transition={TAP_SPRING}
      style={{
        ...style,
        x: isMagneticActive ? springX : 0,
        y: isMagneticActive ? springY : 0,
      }}
      {...props}
    >
      {children}
    </motion.button>
  );
}
````

## `src/components/ui/ProjectCaseStudyModal.tsx`

````tsx
import {
  ArrowRight,
  ArrowUpRight,
  Cpu,
  Lock,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { easeOutExpo, gentleSpring, snappySpring } from '../../config/motion';
import { usePreferences } from '../../context/PreferencesContext';
import { cn } from '../../lib/utils';

export interface ArchitectureFlowNode {
  id: 'input' | 'filter' | 'reasoning' | 'intervention';
  stage: string;
  detail: string;
  runtime: string;
}

export interface TradeoffItem {
  title: string;
  decision: string;
  guarantee: string;
}

export interface ProjectExternalLink {
  label: string;
  href: string;
}

export interface ProjectCaseStudy {
  id: string;
  title: string;
  domain: string;
  badge: string;
  visibility: 'Public' | 'Private Repo';
  summary: string;
  tags: readonly string[];
  links?: readonly ProjectExternalLink[];
  impact: {
    problem: string;
    humanOutcome: string;
    principles: readonly string[];
  };
  architecture: {
    overview: string;
    pipelineLabel: string;
    nodes: readonly [
      ArchitectureFlowNode,
      ArchitectureFlowNode,
      ArchitectureFlowNode,
      ArchitectureFlowNode,
    ];
    invariants: readonly string[];
  };
  security: {
    overview: string;
    tradeoffs: readonly TradeoffItem[];
  };
}

interface ProjectCaseStudyModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
}

type CaseStudyTabId = 'impact' | 'architecture' | 'security';

const TABS: readonly { id: CaseStudyTabId; label: string }[] = [
  { id: 'impact', label: 'Problem & Humane Philosophy' },
  { id: 'architecture', label: 'System Architecture' },
  { id: 'security', label: 'Security & Privacy Trade-offs' },
] as const;

const CALM_FADE = { duration: 0.08, ease: 'easeOut' } as const;

export function ProjectCaseStudyModal({
  project,
  onClose,
}: ProjectCaseStudyModalProps) {
  const { calmMode } = usePreferences();
  const [activeTab, setActiveTab] = useState<CaseStudyTabId>('impact');
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (project) {
      setActiveTab('impact');
    }
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const prevBodyOverflow = document.body.style.overflow;
    const htmlEl = document.documentElement;
    const hadLenisStopped = htmlEl.classList.contains('lenis-stopped');

    document.body.style.overflow = 'hidden';
    htmlEl.classList.add('lenis-stopped');

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 20);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevBodyOverflow;
      if (!hadLenisStopped) {
        htmlEl.classList.remove('lenis-stopped');
      }
      previousFocusRef.current?.focus();
    };
  }, [project, onClose]);

  const tabTransition = calmMode ? CALM_FADE : snappySpring;
  const panelTransition = calmMode
    ? CALM_FADE
    : { duration: 0.18, ease: easeOutExpo };

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby={`case-study-heading-${project.id}`}
        >
          {/* Scrim Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={calmMode ? CALM_FADE : { duration: 0.16 }}
            onClick={onClose}
            className="fixed inset-0 bg-[var(--backdrop-scrim)] backdrop-blur-xs"
          />

          {/* Expanded Spatial Card / Calm Overlay */}
          <motion.div
            layoutId={calmMode ? undefined : `card-container-${project.id}`}
            initial={calmMode ? { opacity: 0 } : undefined}
            animate={calmMode ? { opacity: 1 } : undefined}
            exit={calmMode ? { opacity: 0 } : { opacity: 0 }}
            transition={calmMode ? CALM_FADE : gentleSpring}
            data-lenis-prevent
            className={cn(
              'relative z-10 flex max-h-[88svh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl',
              'border border-hairline-strong bg-surface shadow-[0_28px_80px_rgba(0,0,0,0.42)]'
            )}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-hairline px-6 py-5 sm:px-7">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-accent">
                    {project.domain}
                  </span>
                  <span aria-hidden="true" className="text-hairline-strong">
                    ·
                  </span>
                  <span className="rounded-full border border-hairline bg-canvas px-2 py-0.5 font-mono text-[10px] text-muted">
                    {project.visibility}
                  </span>
                </div>

                <motion.h2
                  id={`case-study-heading-${project.id}`}
                  layoutId={calmMode ? undefined : `card-title-${project.id}`}
                  transition={calmMode ? CALM_FADE : gentleSpring}
                  className="mt-2 text-xl font-semibold tracking-tight text-ink sm:text-2xl"
                >
                  {project.title}
                </motion.h2>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <kbd className="hidden sm:inline-flex items-center rounded border border-hairline bg-canvas px-1.5 py-0.5 font-mono text-[10px] leading-none text-muted">
                  ESC
                </kbd>
                <motion.button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close architecture specification"
                  whileTap={calmMode ? undefined : { scale: 0.94 }}
                  transition={tabTransition}
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-hairline bg-canvas text-muted hover:border-hairline-strong hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </motion.button>
              </div>
            </div>

            {/* Engineering Section Tabs */}
            <div
              role="tablist"
              aria-label="Architecture specification sections"
              className="flex items-center gap-1 overflow-x-auto border-b border-hairline bg-canvas/45 px-6 py-2.5 sm:px-7"
            >
              {TABS.map((tab) => {
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    id={`tab-${tab.id}`}
                    aria-selected={isSelected}
                    aria-controls={`panel-${tab.id}`}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      'relative shrink-0 cursor-pointer rounded-full px-3.5 py-1.5 font-mono text-[11px] outline-none focus-visible:ring-1 focus-visible:ring-accent',
                      isSelected
                        ? 'text-ink font-medium'
                        : 'text-muted hover:text-ink'
                    )}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId={calmMode ? undefined : 'case-study-tab-pill'}
                        aria-hidden="true"
                        transition={tabTransition}
                        className="absolute inset-0 z-0 rounded-full border border-hairline-strong bg-surface"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Scrollable Body */}
            <div
              data-lenis-prevent
              className="flex-1 overflow-y-auto px-6 py-6 sm:px-7"
            >
              <AnimatePresence mode="wait" initial={false}>
                {activeTab === 'impact' && (
                  <motion.div
                    key="impact"
                    role="tabpanel"
                    id="panel-impact"
                    aria-labelledby="tab-impact"
                    initial={calmMode ? { opacity: 0 } : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={panelTransition}
                    className="space-y-5"
                  >
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="rounded-2xl border border-hairline bg-canvas/70 p-4">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                          The Problem
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-ink/90">
                          {project.impact.problem}
                        </p>
                      </div>

                      <div className="rounded-2xl border border-hairline bg-canvas/70 p-4">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-accent">
                          Humane Outcome
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-ink/90">
                          {project.impact.humanOutcome}
                        </p>
                      </div>
                    </div>

                    <div className="rounded-2xl border border-hairline bg-canvas/70 p-4">
                      <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-muted">
                        <Sparkles
                          className="h-3.5 w-3.5 text-accent"
                          aria-hidden="true"
                        />
                        <span>Engineering &amp; Humane Principles</span>
                      </div>
                      <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {project.impact.principles.map((principle) => (
                          <li
                            key={principle}
                            className="flex items-start gap-2 rounded-xl border border-hairline bg-surface px-3 py-2 text-xs leading-relaxed text-ink/90"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                            />
                            <span>{principle}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'architecture' && (
                  <motion.div
                    key="architecture"
                    role="tabpanel"
                    id="panel-architecture"
                    aria-labelledby="tab-architecture"
                    initial={calmMode ? { opacity: 0 } : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={panelTransition}
                    className="space-y-5"
                  >
                    <p className="text-sm leading-relaxed text-muted">
                      {project.architecture.overview}
                    </p>

                    {/* Clean SVG + CSS Node Flow Diagram */}
                    <div className="rounded-2xl border border-hairline bg-canvas/80 p-4 sm:p-5">
                      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-muted">
                          <Cpu
                            className="h-3.5 w-3.5 text-accent"
                            aria-hidden="true"
                          />
                          <span>System Architecture Flow</span>
                        </span>
                        <span className="font-mono text-[10px] text-accent">
                          {project.architecture.pipelineLabel}
                        </span>
                      </div>

                      <svg
                        aria-hidden="true"
                        viewBox="0 0 800 24"
                        className="mb-2 hidden h-5 w-full md:block"
                        fill="none"
                      >
                        <line
                          x1="96"
                          y1="12"
                          x2="704"
                          y2="12"
                          stroke="var(--border-strong)"
                          strokeWidth="1.5"
                          strokeDasharray="4 4"
                        />
                        {[96, 298, 502, 704].map((cx) => (
                          <g key={cx}>
                            <circle
                              cx={cx}
                              cy="12"
                              r="5"
                              fill="var(--bg-surface)"
                              stroke="var(--accent-safety)"
                              strokeWidth="1.5"
                            />
                            <circle
                              cx={cx}
                              cy="12"
                              r="2"
                              fill="var(--accent-safety)"
                            />
                          </g>
                        ))}
                        {[197, 400, 603].map((x) => (
                          <path
                            key={x}
                            d={`M ${x - 4} 8 L ${x + 2} 12 L ${x - 4} 16`}
                            stroke="var(--accent-safety)"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        ))}
                      </svg>

                      <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
                        {project.architecture.nodes.map((node, index) => (
                          <div
                            key={node.id}
                            className="relative flex flex-col justify-between rounded-xl border border-hairline bg-surface p-3"
                          >
                            <div>
                              <div className="flex items-center justify-between gap-1">
                                <span className="font-mono text-[10px] text-accent">
                                  0{index + 1}
                                </span>
                                <span className="rounded bg-canvas px-1.5 py-0.5 font-mono text-[9px] text-muted">
                                  {node.runtime}
                                </span>
                              </div>
                              <h3 className="mt-1.5 text-xs font-semibold tracking-tight text-ink">
                                {node.stage}
                              </h3>
                              <p className="mt-1 text-[11px] leading-relaxed text-muted">
                                {node.detail}
                              </p>
                            </div>

                            {index < project.architecture.nodes.length - 1 && (
                              <div
                                aria-hidden="true"
                                className="mt-2 flex justify-center text-accent/70 md:hidden"
                              >
                                <ArrowRight className="h-3.5 w-3.5 rotate-90" />
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-2xl border border-hairline bg-canvas/70 p-4">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                        System Invariants
                      </p>
                      <ul className="mt-2.5 space-y-1.5">
                        {project.architecture.invariants.map((invariant) => (
                          <li
                            key={invariant}
                            className="flex items-start gap-2 font-mono text-[11px] leading-relaxed text-ink/90"
                          >
                            <span aria-hidden="true" className="text-accent">
                              ›
                            </span>
                            <span>{invariant}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'security' && (
                  <motion.div
                    key="security"
                    role="tabpanel"
                    id="panel-security"
                    aria-labelledby="tab-security"
                    initial={calmMode ? { opacity: 0 } : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={panelTransition}
                    className="space-y-4"
                  >
                    <div className="flex items-start gap-3 rounded-2xl border border-accent/30 bg-accent-soft p-4">
                      <Lock
                        className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      <p className="text-xs leading-relaxed text-ink/90 sm:text-sm">
                        {project.security.overview}
                      </p>
                    </div>

                    <div className="space-y-3">
                      {project.security.tradeoffs.map((item) => (
                        <div
                          key={item.title}
                          className="rounded-2xl border border-hairline bg-canvas/70 p-4"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h3 className="text-sm font-medium tracking-tight text-ink">
                              {item.title}
                            </h3>
                            <span className="inline-flex items-center gap-1 rounded-full border border-hairline bg-surface px-2.5 py-0.5 font-mono text-[10px] text-accent">
                              <ShieldCheck
                                className="h-3 w-3"
                                aria-hidden="true"
                              />
                              <span>{item.guarantee}</span>
                            </span>
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-muted sm:text-[13px]">
                            {item.decision}
                          </p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Footer Metadata Strip */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline bg-canvas/45 px-6 py-3.5 sm:px-7">
              <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-md border border-hairline bg-surface px-2 py-0.5 font-mono text-[10px] text-muted"
                  >
                    {tag}
                  </li>
                ))}
              </ul>

              {project.links && project.links.length > 0 ? (
                <div className="flex flex-wrap items-center gap-2">
                  {project.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-hairline bg-surface px-2.5 py-1 font-mono text-[10px] text-ink hover:border-accent/60 hover:text-accent"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              ) : (
                <span className="font-mono text-[10px] text-muted">
                  {calmMode ? 'Calm Mode: Instant Fade' : 'Spatial Spec View'}
                </span>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
````

## `src/config/motion.ts`

````ts
import type { Transition } from 'motion/react';
import { usePreferences } from '../context/PreferencesContext';

/** Snappy tactile spring for buttons, pills, and micro-interactions */
export const snappySpring: Transition = {
  type: 'spring',
  stiffness: 420,
  damping: 32,
  mass: 0.8,
};

/** Gentle spring for larger cards, modals, and section reveals */
export const gentleSpring: Transition = {
  type: 'spring',
  stiffness: 240,
  damping: 28,
  mass: 1,
};

/** Restrained exponential ease-out curve for opacity and transform sweeps */
export const easeOutExpo: [number, number, number, number] = [0.16, 1, 0.3, 1];

/** Instant / gentle opacity-only fade used when Calm Mode is active */
export const calmTransition: Transition = {
  duration: 0.14,
  ease: 'easeOut',
};

export interface MotionHelpers {
  calmMode: boolean;
  snappy: Transition;
  gentle: Transition;
  fadeInUp: {
    initial: { opacity: number; y: number };
    animate: { opacity: number; y: number };
    transition: Transition;
  };
}

/**
 * Centralized motion hook that respects Calm Mode.
 * Only animates GPU-composited properties (`transform`, `opacity`).
 */
export function useMotionPreferences(): MotionHelpers {
  const { calmMode } = usePreferences();

  return {
    calmMode,
    snappy: calmMode ? calmTransition : snappySpring,
    gentle: calmMode ? calmTransition : gentleSpring,
    fadeInUp: {
      initial: { opacity: 0, y: calmMode ? 0 : 12 },
      animate: { opacity: 1, y: 0 },
      transition: calmMode
        ? calmTransition
        : { duration: 0.45, ease: easeOutExpo },
    },
  };
}
````

## `src/context/PreferencesContext.tsx`

````tsx
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

export type ThemeMode = 'dark' | 'warm';

interface PreferencesContextValue {
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  calmMode: boolean;
  setCalmMode: (calm: boolean) => void;
  toggleCalmMode: () => void;
}

const THEME_STORAGE_KEY = 'nejadihsan-theme';
const CALM_STORAGE_KEY = 'nejadihsan-calm-mode';

const PreferencesContext = createContext<PreferencesContextValue | null>(null);

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'dark';
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'dark' || stored === 'warm') {
      return stored;
    }
  } catch {
    // Ignore storage access errors in restricted environments
  }
  return 'dark';
}

function getInitialCalmMode(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const stored = window.localStorage.getItem(CALM_STORAGE_KEY);
    if (stored === 'true') return true;
    if (stored === 'false') return false;
  } catch {
    // Ignore storage access errors
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>(getInitialTheme);
  const [calmMode, setCalmModeState] = useState<boolean>(getInitialCalmMode);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'warm') {
      root.classList.add('theme-warm');
    } else {
      root.classList.remove('theme-warm');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage access errors
    }
  }, [theme]);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.calmMode = calmMode ? 'true' : 'false';
    try {
      window.localStorage.setItem(CALM_STORAGE_KEY, String(calmMode));
    } catch {
      // Ignore storage access errors
    }
  }, [calmMode]);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (event: MediaQueryListEvent) => {
      try {
        const stored = window.localStorage.getItem(CALM_STORAGE_KEY);
        if (stored === null) {
          setCalmModeState(event.matches);
        }
      } catch {
        setCalmModeState(event.matches);
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const setTheme = useCallback((nextTheme: ThemeMode) => {
    setThemeState(nextTheme);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => (prev === 'dark' ? 'warm' : 'dark'));
  }, []);

  const setCalmMode = useCallback((calm: boolean) => {
    setCalmModeState(calm);
  }, []);

  const toggleCalmMode = useCallback(() => {
    setCalmModeState((prev) => !prev);
  }, []);

  const value = useMemo<PreferencesContextValue>(
    () => ({
      theme,
      setTheme,
      toggleTheme,
      calmMode,
      setCalmMode,
      toggleCalmMode,
    }),
    [theme, setTheme, toggleTheme, calmMode, setCalmMode, toggleCalmMode]
  );

  return (
    <PreferencesContext.Provider value={value}>
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences(): PreferencesContextValue {
  const context = useContext(PreferencesContext);
  if (!context) {
    throw new Error('usePreferences must be used within a PreferencesProvider');
  }
  return context;
}
````

## `src/index.css`

````css
@import "tailwindcss";

@theme {
  --font-sans: "Inter", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;

  --color-canvas: var(--bg-canvas);
  --color-surface: var(--bg-surface);
  --color-surface-hover: var(--bg-surface-hover);
  --color-ink: var(--text-primary);
  --color-muted: var(--text-muted);
  --color-hairline: var(--border-subtle);
  --color-hairline-strong: var(--border-strong);
  --color-accent: var(--accent-safety);
  --color-accent-soft: var(--accent-safety-soft);
}

/* Default — Cinema-Dark Neutral */
:root {
  --bg-canvas: #0A0A0B;
  --bg-surface: #121214;
  --bg-surface-hover: #18181B;
  --text-primary: #F4F4F5;
  --text-muted: #A1A1AA;
  --border-subtle: rgba(255, 255, 255, 0.08);
  --border-strong: rgba(255, 255, 255, 0.16);
  --accent-safety: #10B981;
  --accent-safety-soft: rgba(16, 185, 129, 0.12);
  --dot-grid-color: rgba(255, 255, 255, 0.07);
  --glass-bg: rgba(18, 18, 20, 0.72);
  --backdrop-scrim: rgba(0, 0, 0, 0.65);

  color-scheme: dark;
}

/* Alternate — Warm Parchment Editorial */
.theme-warm {
  --bg-canvas: #F6F5F1;
  --bg-surface: #EFECE6;
  --bg-surface-hover: #E7E3DA;
  --text-primary: #18181B;
  --text-muted: #52525B;
  --border-subtle: rgba(24, 24, 27, 0.1);
  --border-strong: rgba(24, 24, 27, 0.2);
  --accent-safety: #059669;
  --accent-safety-soft: rgba(5, 150, 105, 0.1);
  --dot-grid-color: rgba(24, 24, 27, 0.08);
  --glass-bg: rgba(246, 245, 241, 0.78);
  --backdrop-scrim: rgba(24, 24, 27, 0.35);

  color-scheme: light;
}

@layer base {
  html {
    background-color: var(--bg-canvas);
    color: var(--text-primary);
    font-family: var(--font-sans);
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    text-rendering: optimizeLegibility;
    scroll-behavior: auto;
  }

  body {
    margin: 0;
    min-height: 100svh;
    background-color: var(--bg-canvas);
    color: var(--text-primary);
    overflow-x: hidden;
  }

  ::selection {
    background-color: var(--accent-safety-soft);
    color: var(--text-primary);
  }
}

/* Subtle radial-masked dot grid */
.bg-dot-grid {
  background-image: radial-gradient(var(--dot-grid-color) 1px, transparent 1px);
  background-size: 24px 24px;
  mask-image: radial-gradient(ellipse 75% 65% at 50% 25%, #000 35%, transparent 100%);
  -webkit-mask-image: radial-gradient(ellipse 75% 65% at 50% 25%, #000 35%, transparent 100%);
}

/* Lightweight zero-image SVG procedural noise/grain overlay */
.bg-noise-overlay {
  opacity: 0.025;
  pointer-events: none;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
  background-repeat: repeat;
  background-size: 160px 160px;
}

/* Lenis recommended base styles */
html.lenis,
html.lenis body {
  height: auto;
}

.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}

.lenis.lenis-smooth [data-lenis-prevent] {
  overscroll-behavior: contain;
}

.lenis.lenis-stopped {
  overflow: hidden;
}
````

## `src/lib/utils.ts`

````ts
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
````

## `src/main.tsx`

````tsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
````

