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
  useSpring,
  type Variants,
} from 'motion/react';
import { useCallback, useEffect, useRef, type PointerEvent } from 'react';
import { easeOutExpo, snappySpring } from '../../config/motion';
import { usePreferences } from '../../context/PreferencesContext';
import {
  useHasFinePointer,
  useIsMacPlatform,
} from '../../hooks/useDeviceCapabilities';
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

const LENS_OPACITY_SPRING = {
  stiffness: 320,
  damping: 30,
} as const;

export function Hero({ onOpenCommandPalette }: HeroProps) {
  const { calmMode, toggleCalmMode } = usePreferences();
  const { scrollTo } = useSmoothScroll();
  const isMac = useIsMacPlatform();
  const hasFinePointer = useHasFinePointer();

  const surfaceRef = useRef<HTMLDivElement | null>(null);
  const surfaceRectRef = useRef<DOMRect | null>(null);
  const coordReadoutRef = useRef<HTMLSpanElement | null>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const lensOpacity = useSpring(0, LENS_OPACITY_SPRING);

  const isLensEnabled = !calmMode && hasFinePointer;

  useEffect(() => {
    if (!isLensEnabled) {
      lensOpacity.set(0);
      surfaceRectRef.current = null;
    }
  }, [isLensEnabled, lensOpacity]);

  useEffect(() => {
    if (!isLensEnabled) return;
    const invalidateRect = () => {
      surfaceRectRef.current = null;
    };

    window.addEventListener('resize', invalidateRect, { passive: true });
    window.addEventListener('scroll', invalidateRect, { passive: true });
    return () => {
      window.removeEventListener('resize', invalidateRect);
      window.removeEventListener('scroll', invalidateRect);
    };
  }, [isLensEnabled]);

  const updateLensCoordinates = useCallback(
    (clientX: number, clientY: number, rect: DOMRect) => {
      const relX = Math.max(0, Math.round(clientX - rect.left));
      const relY = Math.max(0, Math.round(clientY - rect.top));
      mouseX.set(relX);
      mouseY.set(relY);

      if (coordReadoutRef.current) {
        coordReadoutRef.current.textContent = `X: ${String(relX).padStart(4, '0')} · Y: ${String(relY).padStart(4, '0')} // CAD-LENS`;
      }
    },
    [mouseX, mouseY]
  );

  const handleSurfacePointerEnter = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      if (!isLensEnabled || event.pointerType !== 'mouse') return;
      const rect = event.currentTarget.getBoundingClientRect();
      surfaceRectRef.current = rect;
      updateLensCoordinates(event.clientX, event.clientY, rect);
      lensOpacity.set(1);
    },
    [isLensEnabled, lensOpacity, updateLensCoordinates]
  );

  const handleSurfacePointerMove = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      if (!isLensEnabled || event.pointerType !== 'mouse') return;
      let rect = surfaceRectRef.current;
      if (!rect) {
        rect = event.currentTarget.getBoundingClientRect();
        surfaceRectRef.current = rect;
      }
      updateLensCoordinates(event.clientX, event.clientY, rect);
      lensOpacity.set(1);
    },
    [isLensEnabled, lensOpacity, updateLensCoordinates]
  );

  const handleSurfacePointerLeave = useCallback(() => {
    if (!isLensEnabled) return;
    lensOpacity.set(0);
  }, [isLensEnabled, lensOpacity]);

  // Layer A: X-Ray CAD Blueprint reveal mask + whisper monochrome surface sheen
  const blueprintMask = useMotionTemplate`radial-gradient(210px circle at ${mouseX}px ${mouseY}px, #000 0%, rgba(0, 0, 0, 0.45) 55%, transparent 100%)`;
  const specularSheen = useMotionTemplate`radial-gradient(240px circle at ${mouseX}px ${mouseY}px, var(--specular-surface-sheen), transparent 72%)`;

  // Layer B: Tight 170px monochrome titanium chamfer border highlight
  const chamferBorder = useMotionTemplate`radial-gradient(170px circle at ${mouseX}px ${mouseY}px, var(--specular-edge), transparent 70%)`;

  return (
    <section
      id="hero"
      className="relative mx-auto w-full max-w-5xl px-6 pt-28 pb-20 sm:pt-36 sm:pb-28"
    >
      {/* X-Ray CAD Blueprint Lens Hero Surface */}
      <div
        ref={surfaceRef}
        onPointerEnter={isLensEnabled ? handleSurfacePointerEnter : undefined}
        onPointerMove={isLensEnabled ? handleSurfacePointerMove : undefined}
        onPointerLeave={isLensEnabled ? handleSurfacePointerLeave : undefined}
        className="relative overflow-hidden rounded-3xl border border-hairline bg-surface/65 p-6 sm:p-10 md:p-12"
      >
        {/* Zero-Re-Render Monochrome CAD Optical Layers */}
        {isLensEnabled && (
          <>
            {/* Layer A: X-Ray CAD Blueprint Reveal + Specular Sheen */}
            <motion.div
              aria-hidden="true"
              style={{
                maskImage: blueprintMask,
                WebkitMaskImage: blueprintMask,
                opacity: lensOpacity,
              }}
              className="bg-cad-blueprint pointer-events-none absolute inset-0 z-0"
            />
            <motion.div
              aria-hidden="true"
              style={{
                background: specularSheen,
                opacity: lensOpacity,
              }}
              className="pointer-events-none absolute inset-0 z-0"
            />

            {/* Layer B: Tight Monochrome Titanium Chamfer Border */}
            <motion.div
              aria-hidden="true"
              style={{
                background: chamferBorder,
                opacity: lensOpacity,
                maskImage:
                  'linear-gradient(#000, #000) content-box, linear-gradient(#000, #000)',
                maskComposite: 'exclude',
                WebkitMaskComposite: 'xor',
              }}
              className="pointer-events-none absolute inset-0 z-0 rounded-3xl p-px"
            />

            {/* Layer C: Micro-Telemetry Coordinate Stamp */}
            <motion.div
              aria-hidden="true"
              style={{ opacity: lensOpacity }}
              className="pointer-events-none absolute right-6 bottom-5 z-10 hidden items-center gap-1.5 font-mono text-[10px] tabular-nums tracking-tight text-muted/70 sm:flex"
            >
              <span ref={coordReadoutRef}>
                X: 0000 &middot; Y: 0000 // CAD-LENS
              </span>
            </motion.div>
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
                HUMANE SYSTEMS &bull; LOCAL-FIRST WEB &amp; MOBILE &bull; AGENT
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
                'inline-flex cursor-pointer items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] tracking-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
                calmMode
                  ? 'border-[var(--accent-border)] bg-accent-soft text-accent'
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

          {/* Editorial Headline with Two-Tone Contrast */}
          <motion.h1
            variants={HERO_ITEM_VARIANTS}
            className="max-w-3xl text-balance text-3xl tracking-tight sm:text-5xl lg:text-[52px] lg:leading-[1.08]"
          >
            <span className="font-semibold text-ink">Nejad Ihsan.</span>{' '}
            <span className="font-normal text-muted">
              Engineering intention-driven, privacy-first software—from
              child-safe media engines to local-first AI vaults.
            </span>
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

          {/* Academic Cohort & Internship Availability Strip */}
          <motion.div
            variants={HERO_ITEM_VARIANTS}
            className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] tabular-nums text-muted"
          >
            <span className="inline-flex items-center gap-2 text-ink/90">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-accent"
              />
              <span>B.Tech CSE @ IIIT Kottayam (&apos;29)</span>
            </span>
            <span aria-hidden="true" className="text-hairline-strong">
              &bull;
            </span>
            <span>Post-Sem 3 Break</span>
            <span aria-hidden="true" className="text-hairline-strong">
              &bull;
            </span>
            <span className="text-accent">
              Open to SWE / Design Engineering Internships
            </span>
          </motion.div>

          {/* Magnetic Primary CTA + Command Palette Secondary Action */}
          <motion.div
            variants={HERO_ITEM_VARIANTS}
            className="flex flex-wrap items-center gap-3 pt-1"
          >
            <MagneticButton
              type="button"
              maxDisplacement={7}
              onClick={() => scrollTo('#work')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-canvas hover:opacity-92 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span>Explore Work</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>

            <motion.button
              type="button"
              onClick={onOpenCommandPalette}
              whileTap={calmMode ? undefined : { scale: 0.97 }}
              transition={snappySpring}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-hairline bg-canvas/85 px-4 py-2.5 font-mono text-xs text-muted hover:border-hairline-strong hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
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
