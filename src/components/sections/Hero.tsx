import { ArrowDownRight, Bot, Command, Globe, Shield } from 'lucide-react';
import { motion } from 'motion/react';
import { useMotionPreferences } from '../../config/motion';
import { useSmoothScroll } from '../providers/SmoothScrollProvider';

interface HeroProps {
  onOpenCommandPalette: () => void;
}

const FOCUS_PILLARS = [
  {
    icon: Globe,
    label: 'Web Engineering',
    detail: '60fps tactile interfaces, design systems, and keyboard-first UX.',
  },
  {
    icon: Bot,
    label: 'Agentic AI & Automation',
    detail: 'Deterministic tool-use pipelines and human-in-the-loop orchestration.',
  },
  {
    icon: Shield,
    label: 'Cyber Mental Health & Child Safety',
    detail: 'Consent-first motion, calm defaults, and protective digital architecture.',
  },
] as const;

export function Hero({ onOpenCommandPalette }: HeroProps) {
  const { fadeInUp, snappy, calmMode } = useMotionPreferences();
  const { scrollTo } = useSmoothScroll();

  return (
    <section
      id="hero"
      className="relative mx-auto w-full max-w-5xl px-6 pt-32 pb-20 sm:pt-40 sm:pb-28"
    >
      <motion.div
        initial={fadeInUp.initial}
        animate={fadeInUp.animate}
        transition={fadeInUp.transition}
        className="flex flex-col items-start gap-6"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface px-3 py-1 text-[11px] font-mono uppercase tracking-wider text-muted">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
          <span>Nejad Ihsan · Computer Science &amp; Design Engineering</span>
        </div>

        <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-ink sm:text-6xl sm:leading-[1.06]">
          Crafting calm, high-precision software for web, agents, and safer digital spaces.
        </h1>

        <p className="max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          I build responsive web systems, reliable agentic AI workflows, and
          consent-first interfaces grounded in cyber mental health and child
          safety.
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <motion.button
            type="button"
            onClick={() => scrollTo('#work')}
            whileTap={calmMode ? undefined : { scale: 0.97 }}
            transition={snappy}
            className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-canvas hover:opacity-90 transition-opacity cursor-pointer"
          >
            <span>Explore Sandboxes</span>
            <ArrowDownRight className="h-4 w-4" />
          </motion.button>

          <motion.button
            type="button"
            onClick={onOpenCommandPalette}
            whileTap={calmMode ? undefined : { scale: 0.97 }}
            transition={snappy}
            className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface px-4 py-2.5 text-sm font-mono text-muted hover:text-ink hover:border-hairline-strong transition-colors cursor-pointer"
          >
            <Command className="h-3.5 w-3.5" />
            <span>Press Cmd+K</span>
          </motion.button>
        </div>
      </motion.div>

      <motion.div
        initial={fadeInUp.initial}
        animate={fadeInUp.animate}
        transition={{
          ...fadeInUp.transition,
          delay: calmMode ? 0 : 0.08,
        }}
        className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-3"
      >
        {FOCUS_PILLARS.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <div
              key={pillar.label}
              className="rounded-2xl border border-hairline bg-surface p-5 transition-colors hover:border-hairline-strong"
            >
              <div className="mb-3 flex items-center gap-2.5 text-ink">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-hairline bg-canvas text-accent">
                  <Icon className="h-3.5 w-3.5" />
                </span>
                <h2 className="text-sm font-medium tracking-tight">
                  {pillar.label}
                </h2>
              </div>
              <p className="text-xs leading-relaxed text-muted">
                {pillar.detail}
              </p>
            </div>
          );
        })}
      </motion.div>
    </section>
  );
}
