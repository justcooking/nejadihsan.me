import { ArrowUpRight, Cpu, Layers, ShieldAlert, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { useMotionPreferences } from '../../config/motion';
import { cn } from '../../lib/utils';

type BentoSpan = 'wide' | 'standard';

interface BentoSandboxItem {
  id: string;
  title: string;
  domain: string;
  summary: string;
  span: BentoSpan;
  tags: readonly string[];
  status: string;
  sandboxSlot: ReactNode;
}

function SandboxSlotFrame({
  label,
  hint,
  icon,
}: {
  label: string;
  hint: string;
  icon: ReactNode;
}) {
  return (
    <div className="mt-5 flex min-h-[140px] flex-col justify-between rounded-xl border border-dashed border-hairline-strong bg-canvas/70 p-4">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted">
          {icon}
          <span>{label}</span>
        </span>
        <span className="rounded-full border border-hairline bg-surface px-2 py-0.5 font-mono text-[10px] text-accent">
          SANDBOX SLOT
        </span>
      </div>
      <p className="font-mono text-xs text-muted">{hint}</p>
    </div>
  );
}

const BENTO_ITEMS: readonly BentoSandboxItem[] = [
  {
    id: 'agentic-orchestrator',
    title: 'Agentic Workflow Sandbox',
    domain: 'Agentic AI & Automation',
    summary:
      'Interactive step-trace visualizer for deterministic tool-calling, guardrail checks, and human-in-the-loop approvals.',
    span: 'wide',
    tags: ['TypeScript', 'Tool Orchestration', 'State Machines'],
    status: 'Slot Ready',
    sandboxSlot: (
      <SandboxSlotFrame
        label="trace://agent-pipeline"
        hint="Mount live agent step-graph & latency telemetry component here."
        icon={<Cpu className="h-3.5 w-3.5 text-accent" />}
      />
    ),
  },
  {
    id: 'child-safety-shield',
    title: 'Child Safety & Consent Engine',
    domain: 'Cyber Mental Health',
    summary:
      'Privacy-preserving content guardrail and calm-friction prompt architecture built for young users.',
    span: 'standard',
    tags: ['On-Device Safety', 'Zero Tracking', 'WCAG AA'],
    status: 'Slot Ready',
    sandboxSlot: (
      <SandboxSlotFrame
        label="guardrail://calm-friction"
        hint="Mount interactive safety filter & consent-friction demo."
        icon={<ShieldAlert className="h-3.5 w-3.5 text-accent" />}
      />
    ),
  },
  {
    id: 'tactile-motion-lab',
    title: '60fps Spring Physics Lab',
    domain: 'Web Engineering',
    summary:
      'GPU-composited micro-interaction primitives that automatically degrade to Calm Mode on user preference.',
    span: 'standard',
    tags: ['Motion', 'GPU Composited', 'Calm Mode'],
    status: 'Slot Ready',
    sandboxSlot: (
      <SandboxSlotFrame
        label="physics://spring-bench"
        hint="Mount interactive spring stiffness/damping playground."
        icon={<Sparkles className="h-3.5 w-3.5 text-accent" />}
      />
    ),
  },
  {
    id: 'keyboard-command-surface',
    title: 'Keyboard-First Design System',
    domain: 'Web Engineering',
    summary:
      'Composable command palettes, focus-ring discipline, and dual-theme semantic tokens with zero runtime bloat.',
    span: 'wide',
    tags: ['React 19', 'Tailwind v4', 'cmdk'],
    status: 'Slot Ready',
    sandboxSlot: (
      <SandboxSlotFrame
        label="ui://token-inspector"
        hint="Mount live theme token & keyboard shortcut inspector."
        icon={<Layers className="h-3.5 w-3.5 text-accent" />}
      />
    ),
  },
];

export function ProjectsBento() {
  const { fadeInUp, snappy, calmMode } = useMotionPreferences();

  return (
    <section
      id="work"
      className="mx-auto w-full max-w-5xl px-6 py-16 sm:py-24"
    >
      <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-accent">
            02 / Interactive Architecture
          </p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Selected Work &amp; Mini-Sandboxes
          </h2>
        </div>
        <p className="max-w-sm text-xs leading-relaxed text-muted">
          Modular bento slots engineered to host live interactive components,
          telemetry, and verifiable demos.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
        {BENTO_ITEMS.map((item, index) => (
          <motion.article
            key={item.id}
            initial={fadeInUp.initial}
            whileInView={fadeInUp.animate}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              ...fadeInUp.transition,
              delay: calmMode ? 0 : index * 0.05,
            }}
            whileHover={calmMode ? undefined : { y: -2 }}
            className={cn(
              'group flex flex-col justify-between rounded-2xl border border-hairline bg-surface p-6',
              'transition-colors hover:border-hairline-strong',
              item.span === 'wide' ? 'md:col-span-7' : 'md:col-span-5'
            )}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
                  {item.domain}
                </span>
                <motion.span
                  transition={snappy}
                  className="inline-flex items-center gap-1 rounded-full border border-hairline bg-canvas px-2.5 py-0.5 font-mono text-[10px] text-muted group-hover:text-ink transition-colors"
                >
                  <span>{item.status}</span>
                  <ArrowUpRight className="h-3 w-3" />
                </motion.span>
              </div>

              <h3 className="mt-3 text-lg font-medium tracking-tight text-ink">
                {item.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                {item.summary}
              </p>

              {item.sandboxSlot}
            </div>

            <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
              {item.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-md border border-hairline bg-canvas px-2 py-0.5 font-mono text-[11px] text-muted"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
