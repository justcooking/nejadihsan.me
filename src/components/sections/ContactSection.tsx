import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { motion } from 'motion/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { snappySpring, useMotionPreferences } from '../../config/motion';
import {
  CONTACT_EMAIL,
  GITHUB_PROFILE_URL,
  GMAIL_COMPOSE_URL,
} from '../../config/site';
import { cn } from '../../lib/utils';
import { useSmoothScroll } from '../providers/SmoothScrollProvider';
import { GitHubIcon } from '../ui/GitHubIcon';
import { useToast } from '../ui/ToastProvider';

export function ContactSection() {
  const { calmMode, fadeInUp } = useMotionPreferences();
  const { scrollTo } = useSmoothScroll();
  const { showToast } = useToast();
  const [copied, setCopied] = useState<boolean>(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      showToast('Copied email to clipboard');
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.open(GMAIL_COMPOSE_URL, '_blank', 'noopener,noreferrer');
    }
  }, [showToast]);

  return (
    <section
      id="contact"
      className="mx-auto w-full max-w-5xl px-6 pt-8 pb-20 sm:pb-24"
    >
      <motion.div
        initial={calmMode ? false : fadeInUp.initial}
        whileInView={fadeInUp.animate}
        viewport={{ once: true, amount: 0.25 }}
        transition={fadeInUp.transition}
        className="relative overflow-hidden rounded-3xl border border-hairline bg-surface p-7 sm:p-10"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-ink/20 to-transparent"
        />

        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
            04 / Contact &amp; Collaborations
          </p>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-canvas px-2.5 py-0.5 font-mono text-[10px] text-muted">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-accent"
            />
            <span>Open to SWE / Design Engineering Internships</span>
          </span>
        </div>

        <blockquote className="mt-4 max-w-3xl text-balance text-xl font-medium tracking-tight text-ink sm:text-2xl sm:leading-snug">
          &ldquo;Code is abundant now. Conviction isn&apos;t. If you&apos;re
          building something that gives people their mind, time, or dignity
          back&mdash;let&apos;s build.&rdquo;
        </blockquote>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={GMAIL_COMPOSE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-canvas hover:opacity-92 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Contact via Email</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <motion.button
            type="button"
            onClick={() => void handleCopyEmail()}
            whileTap={calmMode ? undefined : { scale: 0.97 }}
            transition={snappySpring}
            className={cn(
              'inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
              copied
                ? 'border-[var(--accent-border)] bg-accent-soft text-accent'
                : 'border-hairline bg-canvas text-ink hover:border-hairline-strong hover:bg-surface-hover'
            )}
          >
            {copied ? (
              <Check className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Copy className="h-4 w-4 text-muted" aria-hidden="true" />
            )}
            <span>{copied ? 'Copied Email' : 'Copy Email'}</span>
            <kbd
              className={cn(
                'rounded border px-1.5 py-0.5 font-mono text-[10px] leading-none',
                copied
                  ? 'border-[var(--accent-border)] bg-surface text-accent'
                  : 'border-hairline bg-surface text-muted'
              )}
            >
              C
            </kbd>
          </motion.button>

          <a
            href={GITHUB_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-canvas px-4 py-2.5 font-mono text-xs text-muted hover:border-hairline-strong hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <GitHubIcon className="h-3.5 w-3.5" />
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => scrollTo('#work')}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-hairline bg-canvas px-4 py-2.5 font-mono text-xs text-muted hover:border-hairline-strong hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <span>Revisit Shipped Systems</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-4 font-mono text-[11px] text-muted">
          {CONTACT_EMAIL} &middot; Currently on Sem-3 break @ IIIT Kottayam
          &middot; Available for internships &amp; humane tech collaborations
        </p>
      </motion.div>
    </section>
  );
}
