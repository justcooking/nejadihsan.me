import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Cpu,
  Link2,
  Lock,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { easeOutExpo, gentleSpring, snappySpring } from '../../config/motion';
import { SITE_URL } from '../../config/site';
import { usePreferences } from '../../context/PreferencesContext';
import { cn } from '../../lib/utils';
import { useToast } from './ToastProvider';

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

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'textarea:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

const CALM_FADE = { duration: 0.08, ease: 'easeOut' } as const;

export function ProjectCaseStudyModal({
  project,
  onClose,
}: ProjectCaseStudyModalProps) {
  const { calmMode } = usePreferences();
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState<CaseStudyTabId>('impact');
  const [copiedLink, setCopiedLink] = useState<boolean>(false);
  const [prevProjectId, setPrevProjectId] = useState<string | null>(
    project?.id ?? null
  );

  const currentProjectId = project?.id ?? null;
  if (currentProjectId !== prevProjectId) {
    setPrevProjectId(currentProjectId);
    if (currentProjectId !== null) {
      setActiveTab('impact');
      setCopiedLink(false);
    }
  }

  const modalRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  // Strict keyboard focus trap, Escape close, focus restore, and scroll lock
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
        return;
      }

      if (event.key !== 'Tab') return;
      const container = modalRef.current;
      if (!container) return;

      const focusable = Array.from(
        container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      ).filter((el) => el.offsetParent !== null);

      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const current = document.activeElement;

      if (event.shiftKey) {
        if (current === first || !container.contains(current)) {
          event.preventDefault();
          last.focus();
        }
      } else if (current === last || !container.contains(current)) {
        event.preventDefault();
        first.focus();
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
      const triggerToRestore = previousFocusRef.current;
      window.requestAnimationFrame(() => {
        triggerToRestore?.focus();
      });
    };
  }, [project, onClose]);

  const handleCopySpecLink = useCallback(async () => {
    if (!project) return;
    const base =
      typeof window !== 'undefined' &&
      window.location.origin.startsWith('http')
        ? `${window.location.origin}${window.location.pathname}`
        : `${SITE_URL}/`;
    const shareUrl = `${base}?spec=${encodeURIComponent(project.id)}`;

    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      showToast('Copied spec link to clipboard');
      window.setTimeout(() => setCopiedLink(false), 1800);
    } catch {
      showToast('Copy unavailable in this browser');
    }
  }, [project, showToast]);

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
            ref={modalRef}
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
                    &middot;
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
                <motion.button
                  type="button"
                  onClick={() => void handleCopySpecLink()}
                  whileTap={calmMode ? undefined : { scale: 0.96 }}
                  transition={tabTransition}
                  className={cn(
                    'inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
                    copiedLink
                      ? 'border-[var(--accent-border)] bg-accent-soft text-accent'
                      : 'border-hairline bg-canvas text-muted hover:border-hairline-strong hover:text-ink'
                  )}
                >
                  {copiedLink ? (
                    <Check className="h-3 w-3" aria-hidden="true" />
                  ) : (
                    <Link2 className="h-3 w-3" aria-hidden="true" />
                  )}
                  <span className="hidden sm:inline">
                    {copiedLink ? 'Copied Link' : 'Copy Spec Link'}
                  </span>
                </motion.button>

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
                      'relative shrink-0 cursor-pointer rounded-full px-3.5 py-1.5 font-mono text-[11px] outline-none focus-visible:ring-2 focus-visible:ring-accent',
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
                                <span className="font-mono text-[10px] tabular-nums text-accent">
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
                              &rsaquo;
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
                    <div className="flex items-start gap-3 rounded-2xl border border-[var(--accent-border)] bg-accent-soft p-4">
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
                      className="inline-flex items-center gap-1 rounded-full border border-hairline bg-surface px-2.5 py-1 font-mono text-[10px] text-ink hover:border-[var(--accent-border)] hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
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
