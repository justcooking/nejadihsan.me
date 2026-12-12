import {
  ArrowUpRight,
  Check,
  Copy,
  Dumbbell,
  Mail,
  Radio,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { snappySpring, useMotionPreferences } from '../../config/motion';
import { CONTACT_EMAIL, GMAIL_COMPOSE_URL } from '../../config/site';
import { usePreferences } from '../../context/PreferencesContext';
import { cn } from '../../lib/utils';
import { useSmoothScroll } from '../providers/SmoothScrollProvider';
import { KeepyUppyCanvas } from '../sandboxes/KeepyUppyCanvas';
import { useToast } from '../ui/ToastProvider';

interface WindowWithWebkitAudio extends Window {
  webkitAudioContext?: typeof AudioContext;
}

/* -------------------------------------------------------------------------- */
/* Card B: Acoustic Stillness — 0.1 Hz Breathing Visualizer + Web Audio       */
/* -------------------------------------------------------------------------- */

function AcousticStillnessCard() {
  const { calmMode } = usePreferences();
  const [audioPlaying, setAudioPlaying] = useState<boolean>(false);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const sourceRef = useRef<AudioBufferSourceNode | null>(null);

  const stopAudioEngine = useCallback((immediate: boolean) => {
    const ctx = audioCtxRef.current;
    const gain = gainNodeRef.current;
    const source = sourceRef.current;

    if (!ctx || !gain) return;

    if (immediate) {
      try {
        source?.stop();
        source?.disconnect();
        void ctx.close();
      } catch {
        // Ignore already-stopped audio nodes
      }
      sourceRef.current = null;
      gainNodeRef.current = null;
      audioCtxRef.current = null;
      return;
    }

    const now = ctx.currentTime;
    gain.gain.cancelScheduledValues(now);
    gain.gain.setValueAtTime(gain.gain.value, now);
    gain.gain.linearRampToValueAtTime(0.0001, now + 0.45);

    window.setTimeout(() => {
      try {
        source?.stop();
        source?.disconnect();
        void ctx.close();
      } catch {
        // Ignore already-stopped audio nodes
      }
      sourceRef.current = null;
      gainNodeRef.current = null;
      audioCtxRef.current = null;
    }, 500);
  }, []);

  useEffect(() => {
    return () => stopAudioEngine(true);
  }, [stopAudioEngine]);

  const toggleStillnessAudio = useCallback(async () => {
    if (audioPlaying) {
      setAudioPlaying(false);
      stopAudioEngine(false);
      return;
    }

    try {
      const AudioCtor =
        window.AudioContext ||
        (window as WindowWithWebkitAudio).webkitAudioContext;
      if (!AudioCtor) return;

      const ctx = new AudioCtor();
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }

      // Synthesize 4 seconds of warm brown noise (integrated white noise)
      const bufferSize = ctx.sampleRate * 4;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        lastOut = (lastOut + 0.02 * white) / 1.02;
        output[i] = lastOut * 3.2;
      }

      const source = ctx.createBufferSource();
      source.buffer = noiseBuffer;
      source.loop = true;

      // Low-pass filter for warm rain / stillness frequency profile
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(340, ctx.currentTime);
      filter.Q.setValueAtTime(0.7, ctx.currentTime);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.14, ctx.currentTime + 0.8);

      source.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      source.start();

      audioCtxRef.current = ctx;
      gainNodeRef.current = gain;
      sourceRef.current = source;
      setAudioPlaying(true);
    } catch {
      setAudioPlaying(false);
    }
  }, [audioPlaying, stopAudioEngine]);

  return (
    <div className="flex h-full flex-col justify-between gap-4 rounded-2xl border border-hairline bg-surface p-5 sm:p-6">
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-accent">
            <Radio className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Acoustic Stillness</span>
          </span>
          <span className="font-mono text-[10px] tabular-nums text-muted">
            0.1 Hz &middot; 6 breaths/min
          </span>
        </div>

        <h3 className="text-lg font-semibold tracking-tight text-ink">
          Quran &amp; Calm Frequencies
        </h3>
        <p className="text-xs leading-relaxed text-muted">
          Listening to Quran recitation shaped the quiet restraint behind{' '}
          <strong className="font-medium text-ink">Hilm Radio</strong> and{' '}
          <strong className="font-medium text-ink">Hifz Journal</strong>—spaces
          built for presence rather than noise.
        </p>
      </div>

      {/* Serene 3-Layer Mihrab-Proportioned Harmonic SVG */}
      <div className="relative overflow-hidden rounded-xl border border-hairline bg-canvas/85 px-4 py-5">
        <svg
          viewBox="0 0 320 112"
          role="img"
          aria-label="Minimal three-layer harmonic sine wave framed by an architectural arch"
          className="h-28 w-full select-none"
          fill="none"
        >
          {/* Subtle architectural mihrab arch proportion */}
          <path
            d="M 112 106 L 112 52 C 112 24, 138 10, 160 6 C 182 10, 208 24, 208 52 L 208 106"
            stroke="var(--border-strong)"
            strokeWidth="1"
            strokeOpacity="0.55"
          />

          {/* Layer 1: Primary Harmonic */}
          <motion.path
            d="M 12 62 C 62 32, 112 92, 160 62 C 208 32, 258 92, 308 62"
            stroke="var(--accent-safety)"
            strokeWidth="1.6"
            strokeLinecap="round"
            initial={false}
            animate={
              calmMode
                ? { opacity: 0.75, scaleY: 1 }
                : {
                    opacity: [0.45, 0.9, 0.45],
                    scaleY: [0.85, 1.15, 0.85],
                  }
            }
            transition={
              calmMode
                ? { duration: 0.08 }
                : { duration: 10, repeat: Infinity, ease: 'easeInOut' }
            }
            style={{ transformOrigin: '160px 62px' }}
          />

          {/* Layer 2: Soft Secondary Harmonic */}
          <motion.path
            d="M 12 62 C 66 84, 116 40, 160 62 C 204 84, 254 40, 308 62"
            stroke="var(--accent-safety)"
            strokeWidth="1.15"
            strokeOpacity="0.45"
            strokeLinecap="round"
            initial={false}
            animate={
              calmMode
                ? { opacity: 0.4, scaleY: 1 }
                : {
                    opacity: [0.22, 0.55, 0.22],
                    scaleY: [1.1, 0.85, 1.1],
                  }
            }
            transition={
              calmMode
                ? { duration: 0.08 }
                : { duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }
            }
            style={{ transformOrigin: '160px 62px' }}
          />

          {/* Layer 3: Baseline Drift */}
          <motion.path
            d="M 12 62 C 84 48, 128 76, 160 62 C 192 48, 236 76, 308 62"
            stroke="var(--text-muted)"
            strokeWidth="1"
            strokeOpacity="0.35"
            strokeLinecap="round"
            initial={false}
            animate={
              calmMode
                ? { opacity: 0.3, scaleY: 1 }
                : {
                    opacity: [0.2, 0.45, 0.2],
                    scaleY: [0.92, 1.08, 0.92],
                  }
            }
            transition={
              calmMode
                ? { duration: 0.08 }
                : { duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1.6 }
            }
            style={{ transformOrigin: '160px 62px' }}
          />
        </svg>
      </div>

      {/* Optional Native Web Audio Brown-Noise / Rain Stillness Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-hairline pt-3.5">
        <span className="font-mono text-[10px] text-muted">
          Native Web Audio &bull; Zero MP3s
        </span>

        <motion.button
          type="button"
          onClick={() => void toggleStillnessAudio()}
          aria-pressed={audioPlaying}
          whileTap={calmMode ? undefined : { scale: 0.96 }}
          transition={snappySpring}
          className={cn(
            'inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
            audioPlaying
              ? 'border-[var(--accent-border)] bg-accent-soft text-accent font-medium'
              : 'border-hairline bg-canvas text-ink hover:border-hairline-strong'
          )}
        >
          {audioPlaying ? (
            <Volume2 className="h-3 w-3" aria-hidden="true" />
          ) : (
            <VolumeX className="h-3 w-3 text-muted" aria-hidden="true" />
          )}
          <span>
            {audioPlaying ? 'Stillness Audio: ON' : 'Rain Stillness Audio'}
          </span>
        </motion.button>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Card C: Hardware, Iron & First Principles (Compact Telemetry Stack)        */
/* -------------------------------------------------------------------------- */

function TelemetryStackCard() {
  const { calmMode } = usePreferences();
  const [ironDayOne, setIronDayOne] = useState<boolean>(false);

  return (
    <div className="flex h-full flex-col justify-between gap-4 rounded-2xl border border-hairline bg-surface p-5 sm:p-6">
      <div className="space-y-1.5">
        <span className="font-mono text-[10px] uppercase tracking-wider text-accent">
          Offline Telemetry &bull; Systems &amp; Discipline
        </span>
        <h3 className="text-lg font-semibold tracking-tight text-ink">
          Hardware, Iron &amp; First Principles
        </h3>
      </div>

      <dl className="divide-y divide-hairline rounded-xl border border-hairline bg-canvas/75 px-4">
        <div className="py-3">
          <dt className="font-mono text-[10px] uppercase tracking-wider text-accent">
            CAMPUS
          </dt>
          <dd className="mt-1 text-xs leading-relaxed text-ink/90">
            IIIT Kottayam (B.Tech CSE, &apos;29) &mdash; currently between Sem 3
            &amp; Sem 4, shipping systems from Kerala.
          </dd>
        </div>

        <div className="py-3">
          <dt className="font-mono text-[10px] uppercase tracking-wider text-muted">
            MACHINES
          </dt>
          <dd className="mt-1 text-xs leading-relaxed text-muted">
            Naked bikes &amp; mechanical engineering&mdash;appreciating systems
            where every exposed part serves an honest purpose.
          </dd>
        </div>

        <div className="py-3">
          <dt className="font-mono text-[10px] uppercase tracking-wider text-muted">
            CURIOSITY
          </dt>
          <dd className="mt-1 text-xs leading-relaxed text-muted">
            Brain &amp; addiction psychology, formal argumentation, math &amp;
            first-principles visualization.
          </dd>
        </div>

        <div className="flex items-center justify-between gap-3 py-3">
          <div className="min-w-0">
            <dt className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-muted">
              <Dumbbell className="h-3 w-3 text-accent" aria-hidden="true" />
              <span>IRON</span>
            </dt>
            <dd className="mt-1 font-mono text-[11px] tabular-nums text-ink">
              Strength Training &middot;{' '}
              <span className={ironDayOne ? 'text-accent' : 'text-muted'}>
                {ironDayOne
                  ? 'Status: Day 1 Compiled'
                  : 'Status: Compiling Day 0 -> Day 1'}
              </span>
            </dd>
          </div>

          <motion.button
            type="button"
            role="switch"
            aria-checked={ironDayOne}
            aria-label="Toggle strength training Day 0 to Day 1 status"
            onClick={() => setIronDayOne((prev) => !prev)}
            whileTap={calmMode ? undefined : { scale: 0.94 }}
            transition={snappySpring}
            className={cn(
              'inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border p-0.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
              ironDayOne
                ? 'border-[var(--accent-border)] bg-accent-soft justify-end'
                : 'border-hairline-strong bg-surface justify-start'
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                'flex h-4 w-4 items-center justify-center rounded-full font-mono text-[9px] font-semibold',
                ironDayOne
                  ? 'bg-accent text-canvas'
                  : 'bg-muted/40 text-ink'
              )}
            >
              {ironDayOne ? '1' : '0'}
            </span>
          </motion.button>
        </div>
      </dl>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Main Section: Beyond the Terminal + Closing Manifesto Banner               */
/* -------------------------------------------------------------------------- */

export function BeyondTerminal() {
  const { fadeInUp, calmMode } = useMotionPreferences();
  const { scrollTo } = useSmoothScroll();
  const { showToast } = useToast();
  const [copied, setCopied] = useState<boolean>(false);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      showToast('Copied email to clipboard');
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${CONTACT_EMAIL}`;
    }
  }, [showToast]);

  return (
    <section
      id="off-clock"
      className="mx-auto w-full max-w-5xl px-6 py-16 sm:py-24"
    >
      <motion.div
        initial={calmMode ? false : fadeInUp.initial}
        whileInView={fadeInUp.animate}
        viewport={{ once: true, amount: 0.15 }}
        transition={fadeInUp.transition}
        className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between"
      >
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-accent">
            04 / Off-Clock
          </p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Beyond the Terminal
          </h2>
        </div>
        <p className="max-w-sm text-xs leading-relaxed text-muted">
          The physics, stillness, and mechanical honesty outside the editor that
          shape how I build software.
        </p>
      </motion.div>

      {/* 3-Card Minimal Personal Grid */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Card A (2-Col Span): Football Physics */}
        <motion.article
          initial={calmMode ? false : fadeInUp.initial}
          whileInView={fadeInUp.animate}
          viewport={{ once: true, amount: 0.15 }}
          transition={fadeInUp.transition}
          className="rounded-2xl border border-hairline bg-surface p-5 sm:p-6 lg:col-span-2"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-accent">
                2D Rigid-Body Impulse &bull; 60fps Canvas
              </span>
              <h3 className="mt-1 text-lg font-semibold tracking-tight text-ink sm:text-xl">
                Football Physics &mdash; Beat My 313 Juggling PR
              </h3>
            </div>
            <span className="rounded-full border border-hairline bg-canvas px-2.5 py-0.5 font-mono text-[10px] tabular-nums text-muted">
              PR: 313 Touches
            </span>
          </div>

          <KeepyUppyCanvas />
        </motion.article>

        {/* Card B: Acoustic Stillness */}
        <motion.div
          initial={calmMode ? false : fadeInUp.initial}
          whileInView={fadeInUp.animate}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            ...fadeInUp.transition,
            delay: calmMode ? 0 : 0.04,
          }}
        >
          <AcousticStillnessCard />
        </motion.div>

        {/* Card C: Hardware, Iron & First Principles */}
        <motion.div
          initial={calmMode ? false : fadeInUp.initial}
          whileInView={fadeInUp.animate}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            ...fadeInUp.transition,
            delay: calmMode ? 0 : 0.08,
          }}
        >
          <TelemetryStackCard />
        </motion.div>
      </div>

      {/* Closing "Pass the Torch" Manifesto Banner */}
      <motion.div
        initial={calmMode ? false : fadeInUp.initial}
        whileInView={fadeInUp.animate}
        viewport={{ once: true, amount: 0.2 }}
        transition={fadeInUp.transition}
        className="mt-12 rounded-3xl border border-hairline-strong bg-surface/80 p-7 sm:p-10"
      >
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
          Pass the Torch
        </p>

        <blockquote className="mt-3 max-w-3xl text-balance text-xl font-medium tracking-tight text-ink sm:text-2xl sm:leading-snug">
          &ldquo;Code is abundant now. Conviction isn&apos;t. If you&apos;re
          building something that gives people their mind, time, or dignity
          back&mdash;let&apos;s build.&rdquo;
        </blockquote>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <motion.button
            type="button"
            onClick={() => void handleCopyEmail()}
            whileTap={calmMode ? undefined : { scale: 0.97 }}
            transition={snappySpring}
            className={cn(
              'inline-flex cursor-pointer items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
              copied
                ? 'border-[var(--accent-border)] bg-accent-soft text-accent'
                : 'border-transparent bg-ink text-canvas hover:opacity-92 transition-opacity'
            )}
          >
            {copied ? (
              <Check className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Copy className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{copied ? 'Copied Email' : 'Copy Email'}</span>
            <kbd
              className={cn(
                'rounded border px-1.5 py-0.5 font-mono text-[10px] leading-none',
                copied
                  ? 'border-[var(--accent-border)] bg-canvas/60 text-accent'
                  : 'border-canvas/25 bg-canvas/15 text-canvas'
              )}
            >
              C
            </kbd>
          </motion.button>

          <a
            href={GMAIL_COMPOSE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-hairline bg-canvas px-4 py-2.5 text-sm font-medium text-ink hover:border-hairline-strong hover:bg-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
            <span>Contact via Email</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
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
          Currently on Sem-3 break @ IIIT Kottayam &middot; Available for
          internships &amp; humane tech collaborations
        </p>
      </motion.div>
    </section>
  );
}
