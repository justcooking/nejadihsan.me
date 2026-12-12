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
