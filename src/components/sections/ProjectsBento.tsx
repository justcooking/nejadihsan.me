import { ArrowRight, ArrowUpRight, Lock, Shield } from 'lucide-react';
import { motion } from 'motion/react';
import {
  Suspense,
  lazy,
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
import {
  CASE_STUDIES,
  MORE_SHIPPED_SYSTEMS,
  type ProjectKey,
} from '../../data/projects';
import { useHasFinePointer } from '../../hooks/useDeviceCapabilities';
import { cn } from '../../lib/utils';
import { CapturabicSandbox } from '../sandboxes/CapturabicSandbox';
import { IdeaMineSandbox } from '../sandboxes/IdeaMineSandbox';
import { MyRootsSandbox } from '../sandboxes/MyRootsSandbox';
import { QalbanionSandbox } from '../sandboxes/QalbanionSandbox';
import { SelectTubeSandbox } from '../sandboxes/SelectTubeSandbox';
import { GitHubIcon } from '../ui/GitHubIcon';
import type { ProjectCaseStudy } from '../ui/ProjectCaseStudyModal';

const ProjectCaseStudyModal = lazy(() =>
  import('../ui/ProjectCaseStudyModal').then((mod) => ({
    default: mod.ProjectCaseStudyModal,
  }))
);

interface CachedCardMetrics {
  el: HTMLElement;
  rect: DOMRect;
}

interface SpecTriggerButtonProps {
  projectTitle: string;
  calmMode: boolean;
  onClick: () => void;
}

function isProjectKey(value: string | null): value is ProjectKey {
  return (
    value !== null && Object.prototype.hasOwnProperty.call(CASE_STUDIES, value)
  );
}

function readSpecFromUrl(): ProjectCaseStudy | null {
  if (typeof window === 'undefined') return null;
  const specParam = new URLSearchParams(window.location.search).get('spec');
  return isProjectKey(specParam) ? CASE_STUDIES[specParam] : null;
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
      className="group/spec inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-hairline-strong bg-canvas px-3 py-1 font-mono text-[11px] text-ink hover:border-[var(--accent-border)] hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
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

/* Monochrome Machined Specular Chamfer Border */
const SPECULAR_CHAMFER_STYLE = {
  background:
    'radial-gradient(220px circle at var(--mouse-x, -999px) var(--mouse-y, -999px), var(--specular-edge), transparent 65%)',
  maskImage:
    'linear-gradient(#000, #000) content-box, linear-gradient(#000, #000)',
  maskComposite: 'exclude',
  WebkitMaskComposite: 'xor',
} as const;

/* Whisper-faint 140px inner CAD blueprint corner reveal on hovered card */
const CARD_CAD_MASK_STYLE = {
  maskImage:
    'radial-gradient(140px circle at var(--mouse-x, -999px) var(--mouse-y, -999px), #000 0%, rgba(0, 0, 0, 0.4) 55%, transparent 100%)',
  WebkitMaskImage:
    'radial-gradient(140px circle at var(--mouse-x, -999px) var(--mouse-y, -999px), #000 0%, rgba(0, 0, 0, 0.4) 55%, transparent 100%)',
} as const;

function CardOpticalLayers({ enabled }: { enabled: boolean }) {
  if (!enabled) return null;

  return (
    <>
      <div
        aria-hidden="true"
        style={CARD_CAD_MASK_STYLE}
        className="bg-cad-blueprint pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-200 group-hover/card:opacity-40"
      />
      <div
        aria-hidden="true"
        style={SPECULAR_CHAMFER_STYLE}
        className="pointer-events-none absolute inset-0 z-10 rounded-2xl p-px opacity-0 transition-opacity duration-200 group-hover/bento:opacity-100"
      />
    </>
  );
}

export function ProjectsBento() {
  const { fadeInUp, calmMode } = useMotionPreferences();
  const hasFinePointer = useHasFinePointer();

  const gridRef = useRef<HTMLDivElement | null>(null);
  const cachedCardsRef = useRef<CachedCardMetrics[] | null>(null);
  const rafIdRef = useRef<number | null>(null);
  const pointerPosRef = useRef<{ x: number; y: number }>({ x: -999, y: -999 });

  const [selectedProject, setSelectedProject] =
    useState<ProjectCaseStudy | null>(readSpecFromUrl);

  const isOpticalTrackingActive = !calmMode && hasFinePointer;

  // Sync browser Back/Forward navigation with ?spec=<id>
  useEffect(() => {
    const handlePopState = () => {
      setSelectedProject(readSpecFromUrl());
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleOpenSpec = useCallback((project: ProjectCaseStudy) => {
    setSelectedProject(project);
    const url = new URL(window.location.href);
    if (url.searchParams.get('spec') !== project.id) {
      url.searchParams.set('spec', project.id);
      window.history.pushState({ spec: project.id }, '', url.toString());
    }
  }, []);

  const handleCloseSpec = useCallback(() => {
    setSelectedProject(null);
    const url = new URL(window.location.href);
    if (url.searchParams.has('spec')) {
      url.searchParams.delete('spec');
      window.history.pushState({ spec: null }, '', url.toString());
    }
  }, []);

  const measureCards = useCallback((): CachedCardMetrics[] => {
    if (!gridRef.current) return [];
    const elements = Array.from(
      gridRef.current.querySelectorAll<HTMLElement>('[data-bento-card="true"]')
    );
    const metrics = elements.map((el) => ({
      el,
      rect: el.getBoundingClientRect(),
    }));
    cachedCardsRef.current = metrics;
    return metrics;
  }, []);

  useEffect(() => {
    if (!isOpticalTrackingActive) {
      cachedCardsRef.current = null;
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
      return;
    }

    const invalidateCache = () => {
      cachedCardsRef.current = null;
    };

    window.addEventListener('resize', invalidateCache, { passive: true });
    window.addEventListener('scroll', invalidateCache, { passive: true });

    return () => {
      window.removeEventListener('resize', invalidateCache);
      window.removeEventListener('scroll', invalidateCache);
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
    };
  }, [isOpticalTrackingActive]);

  const handleGridMouseEnter = useCallback(() => {
    if (!isOpticalTrackingActive) return;
    measureCards();
  }, [isOpticalTrackingActive, measureCards]);

  const handleGridMouseMove = useCallback(
    (event: MouseEvent<HTMLDivElement>) => {
      if (!isOpticalTrackingActive) return;

      pointerPosRef.current.x = event.clientX;
      pointerPosRef.current.y = event.clientY;

      if (rafIdRef.current !== null) return;

      rafIdRef.current = window.requestAnimationFrame(() => {
        rafIdRef.current = null;
        const cards = cachedCardsRef.current ?? measureCards();
        const { x, y } = pointerPosRef.current;

        for (let i = 0; i < cards.length; i++) {
          const { el, rect } = cards[i];
          el.style.setProperty('--mouse-x', `${x - rect.left}px`);
          el.style.setProperty('--mouse-y', `${y - rect.top}px`);
        }
      });
    },
    [isOpticalTrackingActive, measureCards]
  );

  const handleGridMouseLeave = useCallback(() => {
    if (rafIdRef.current !== null) {
      window.cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }

    const cards = cachedCardsRef.current;
    if (cards) {
      for (let i = 0; i < cards.length; i++) {
        cards[i].el.style.setProperty('--mouse-x', '-999px');
        cards[i].el.style.setProperty('--mouse-y', '-999px');
      }
    }
  }, []);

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

      {/* Asymmetric 6-column Bento: Row 1 (4+2), Row 2 (3+3), Row 3 (6) */}
      <div
        ref={gridRef}
        onMouseEnter={isOpticalTrackingActive ? handleGridMouseEnter : undefined}
        onMouseMove={isOpticalTrackingActive ? handleGridMouseMove : undefined}
        onMouseLeave={isOpticalTrackingActive ? handleGridMouseLeave : undefined}
        className="group/bento grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6"
      >
        {/* Row 1 Left: Select Tube (lg:col-span-4) */}
        <motion.div
          initial={calmMode ? false : fadeInUp.initial}
          whileInView={fadeInUp.animate}
          viewport={{ once: true, amount: 0.15 }}
          transition={fadeInUp.transition}
          className="md:col-span-2 lg:col-span-4"
        >
          <motion.article
            data-bento-card="true"
            layoutId={calmMode ? undefined : `card-container-${selectTube.id}`}
            transition={calmMode ? fadeInUp.transition : gentleSpring}
            className="group/card relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-hairline bg-surface p-6"
          >
            <CardOpticalLayers enabled={isOpticalTrackingActive} />

            <div className="relative z-10">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-border)] bg-accent-soft px-2.5 py-0.5 font-mono text-[10px] font-medium text-accent">
                    <Shield className="h-3 w-3" aria-hidden="true" />
                    <span>{selectTube.visibility}</span>
                  </span>
                  <span className="font-mono text-[11px] text-muted">
                    {selectTube.badge}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href="https://justcooking.github.io/Select-Tube/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-hairline bg-canvas px-2.5 py-1 font-mono text-[10px] text-ink hover:border-[var(--accent-border)] hover:text-accent"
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
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                {selectTube.summary}
              </p>

              <SelectTubeSandbox />
            </div>

            <div className="relative z-10 mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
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
                onClick={() => handleOpenSpec(selectTube)}
              />
            </div>
          </motion.article>
        </motion.div>

        {/* Row 1 Right: Qalbanion (lg:col-span-2) */}
        <motion.div
          initial={calmMode ? false : fadeInUp.initial}
          whileInView={fadeInUp.animate}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            ...fadeInUp.transition,
            delay: calmMode ? 0 : 0.04,
          }}
          className="md:col-span-1 lg:col-span-2"
        >
          <motion.article
            data-bento-card="true"
            layoutId={calmMode ? undefined : `card-container-${qalbanion.id}`}
            transition={calmMode ? fadeInUp.transition : gentleSpring}
            className="group/card relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-hairline bg-surface p-5"
          >
            <CardOpticalLayers enabled={isOpticalTrackingActive} />

            <div className="relative z-10 flex flex-1 flex-col">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full border border-[var(--accent-border)] bg-accent-soft px-2 py-0.5 font-mono text-[10px] font-medium text-accent">
                  {qalbanion.visibility}
                </span>
                <div className="flex items-center gap-1.5">
                  <a
                    href="https://qalbanion.vercel.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-hairline bg-canvas px-2 py-0.5 font-mono text-[10px] text-ink hover:border-[var(--accent-border)] hover:text-accent"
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

            <div className="relative z-10 mt-4 flex items-center justify-end border-t border-hairline pt-3.5">
              <SpecTriggerButton
                projectTitle={qalbanion.title}
                calmMode={calmMode}
                onClick={() => handleOpenSpec(qalbanion)}
              />
            </div>
          </motion.article>
        </motion.div>

        {/* Row 2 Left: IdeaMine (lg:col-span-3) */}
        <motion.div
          initial={calmMode ? false : fadeInUp.initial}
          whileInView={fadeInUp.animate}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            ...fadeInUp.transition,
            delay: calmMode ? 0 : 0.06,
          }}
          className="md:col-span-1 lg:col-span-3"
        >
          <motion.article
            data-bento-card="true"
            layoutId={calmMode ? undefined : `card-container-${ideamine.id}`}
            transition={calmMode ? fadeInUp.transition : gentleSpring}
            className="group/card relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-hairline bg-surface p-6"
          >
            <CardOpticalLayers enabled={isOpticalTrackingActive} />

            <div className="relative z-10 flex flex-1 flex-col">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 rounded-full border border-hairline bg-canvas px-2 py-0.5 font-mono text-[10px] text-muted">
                  <Lock className="h-2.5 w-2.5" aria-hidden="true" />
                  <span>{ideamine.visibility}</span>
                </span>
                <a
                  href="https://ideamine-iota.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-hairline bg-canvas px-2 py-0.5 font-mono text-[10px] text-ink hover:border-[var(--accent-border)] hover:text-accent"
                >
                  <span>Live App</span>
                  <ArrowUpRight className="h-2.5 w-2.5" aria-hidden="true" />
                </a>
              </div>

              <motion.h3
                layoutId={calmMode ? undefined : `card-title-${ideamine.id}`}
                className="mt-3 text-lg font-semibold tracking-tight text-ink"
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

            <div className="relative z-10 mt-4 flex items-center justify-end border-t border-hairline pt-3.5">
              <SpecTriggerButton
                projectTitle={ideamine.title}
                calmMode={calmMode}
                onClick={() => handleOpenSpec(ideamine)}
              />
            </div>
          </motion.article>
        </motion.div>

        {/* Row 2 Right: MyRoots (lg:col-span-3) */}
        <motion.div
          initial={calmMode ? false : fadeInUp.initial}
          whileInView={fadeInUp.animate}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            ...fadeInUp.transition,
            delay: calmMode ? 0 : 0.08,
          }}
          className="md:col-span-2 lg:col-span-3"
        >
          <motion.article
            data-bento-card="true"
            layoutId={calmMode ? undefined : `card-container-${myroots.id}`}
            transition={calmMode ? fadeInUp.transition : gentleSpring}
            className="group/card relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-hairline bg-surface p-6"
          >
            <CardOpticalLayers enabled={isOpticalTrackingActive} />

            <div className="relative z-10 flex flex-1 flex-col">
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
                className="mt-3 text-lg font-semibold tracking-tight text-ink"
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

            <div className="relative z-10 mt-4 flex items-center justify-end border-t border-hairline pt-3.5">
              <SpecTriggerButton
                projectTitle={myroots.title}
                calmMode={calmMode}
                onClick={() => handleOpenSpec(myroots)}
              />
            </div>
          </motion.article>
        </motion.div>

        {/* Row 3 Full Width: Capturabic (lg:col-span-6) */}
        <motion.div
          initial={calmMode ? false : fadeInUp.initial}
          whileInView={fadeInUp.animate}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            ...fadeInUp.transition,
            delay: calmMode ? 0 : 0.05,
          }}
          className="md:col-span-2 lg:col-span-6"
        >
          <motion.article
            data-bento-card="true"
            layoutId={calmMode ? undefined : `card-container-${capturabic.id}`}
            transition={calmMode ? fadeInUp.transition : gentleSpring}
            className="group/card relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-hairline bg-surface p-6"
          >
            <CardOpticalLayers enabled={isOpticalTrackingActive} />

            <div className="relative z-10">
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

            <div className="relative z-10 mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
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
                onClick={() => handleOpenSpec(capturabic)}
              />
            </div>
          </motion.article>
        </motion.div>
      </div>

      {/* Compact "More Shipped Systems" Monospace Archive */}
      <div className="mt-12 rounded-2xl border border-hairline bg-surface/65 p-5 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-3">
          <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-ink">
            More Shipped Systems
          </h3>
          <span className="font-mono text-[10px] text-muted">
            Production Archive &bull; Public &amp; Private Builds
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
                        ? 'border-[var(--accent-border)] bg-accent-soft text-accent'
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
                    className="inline-flex items-center gap-1 rounded-full border border-hairline bg-canvas px-2.5 py-1 font-mono text-[10px] text-ink hover:border-[var(--accent-border)] hover:text-accent"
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

      {selectedProject !== null && (
        <Suspense fallback={null}>
          <ProjectCaseStudyModal
            project={selectedProject}
            onClose={handleCloseSpec}
          />
        </Suspense>
      )}
    </section>
  );
}
