import { RotateCcw, Trophy } from 'lucide-react';
import { motion } from 'motion/react';
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent,
} from 'react';
import { snappySpring } from '../../config/motion';
import { usePreferences } from '../../context/PreferencesContext';
import { cn } from '../../lib/utils';

const NEJAD_PR = 313;
const BALL_RADIUS = 22;
const GRAVITY = 1350; // px / s^2
const KICK_VY = -640; // px / s upward impulse
const KICK_X_FACTOR = 7.4;
const WALL_RESTITUTION = 0.72;
const FLOOR_RESTITUTION = 0.48;
const AIR_DRAG = 0.996;
const FLOOR_FRICTION = 0.9;
const HIT_PADDING = 26;

interface BallPhysics {
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  omega: number;
  isMoving: boolean;
  inAir: boolean;
}

interface PaletteColors {
  ink: string;
  muted: string;
  hairline: string;
  accent: string;
  surface: string;
  canvas: string;
}

function readThemePalette(): PaletteColors {
  const styles = window.getComputedStyle(document.documentElement);
  return {
    ink: styles.getPropertyValue('--text-primary').trim() || '#F4F4F5',
    muted: styles.getPropertyValue('--text-muted').trim() || '#A1A1AA',
    hairline:
      styles.getPropertyValue('--border-strong').trim() ||
      'rgba(255,255,255,0.16)',
    accent: styles.getPropertyValue('--accent-safety').trim() || '#10B981',
    surface: styles.getPropertyValue('--bg-surface').trim() || '#121214',
    canvas: styles.getPropertyValue('--bg-canvas').trim() || '#0A0A0B',
  };
}

function getMilestoneMessage(touches: number): string | null {
  if (touches === 10) return '10 TOUCHES · WARMED UP';
  if (touches === 50) return '50 TOUCHES · DIALED IN';
  if (touches === NEJAD_PR) return '313 TOUCHES · PR TIED';
  if (touches === NEJAD_PR + 1) return '314 TOUCHES · NEW RECORD';
  return null;
}

export function KeepyUppyCanvas() {
  const { calmMode, theme } = usePreferences();

  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafIdRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);
  const sizeRef = useRef<{ width: number; height: number }>({
    width: 640,
    height: 220,
  });
  const paletteRef = useRef<PaletteColors>({
    ink: '#F4F4F5',
    muted: '#A1A1AA',
    hairline: 'rgba(255,255,255,0.16)',
    accent: '#10B981',
    surface: '#121214',
    canvas: '#0A0A0B',
  });

  const ballRef = useRef<BallPhysics>({
    x: 320,
    y: 220 - 16 - BALL_RADIUS,
    vx: 0,
    vy: 0,
    angle: 0,
    omega: 0,
    isMoving: false,
    inAir: false,
  });

  const touchesRef = useRef<number>(0);
  const bestRef = useRef<number>(0);
  const milestoneTimerRef = useRef<number | null>(null);

  const [touches, setTouches] = useState<number>(0);
  const [sessionBest, setSessionBest] = useState<number>(0);
  const [milestoneBanner, setMilestoneBanner] = useState<string | null>(null);

  const getFloorY = useCallback((): number => {
    return sizeRef.current.height - 16;
  }, []);

  const drawFrame = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { width, height } = sizeRef.current;
    const floorY = height - 16;
    const ball = ballRef.current;
    const colors = paletteRef.current;

    ctx.clearRect(0, 0, width, height);

    // 1px crisp floor line
    ctx.beginPath();
    ctx.moveTo(16, floorY + 0.5);
    ctx.lineTo(width - 16, floorY + 0.5);
    ctx.strokeStyle = colors.hairline;
    ctx.lineWidth = 1;
    ctx.stroke();

    // Subtle elevation shadow on floor
    const heightAboveFloor = Math.max(0, floorY - (ball.y + BALL_RADIUS));
    const shadowScale = Math.max(0.32, 1 - heightAboveFloor / 220);
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(
      ball.x,
      floorY + 1,
      BALL_RADIUS * 0.9 * shadowScale,
      3 * shadowScale,
      0,
      0,
      Math.PI * 2
    );
    ctx.fillStyle = colors.hairline;
    ctx.globalAlpha = 0.55 * shadowScale;
    ctx.fill();
    ctx.restore();

    // Geometric minimal football
    ctx.save();
    ctx.translate(ball.x, ball.y);
    ctx.rotate(ball.angle);

    // Outer sphere
    ctx.beginPath();
    ctx.arc(0, 0, BALL_RADIUS, 0, Math.PI * 2);
    ctx.fillStyle = colors.surface;
    ctx.fill();
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = ball.inAir ? colors.accent : colors.ink;
    ctx.stroke();

    // Minimal central pentagon
    const innerR = BALL_RADIUS * 0.42;
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
      const a = (i * Math.PI * 2) / 5 - Math.PI / 2;
      const px = Math.cos(a) * innerR;
      const py = Math.sin(a) * innerR;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fillStyle = ball.inAir ? colors.accent : colors.ink;
    ctx.globalAlpha = ball.inAir ? 0.22 : 0.14;
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.lineWidth = 1.25;
    ctx.strokeStyle = ball.inAir ? colors.accent : colors.ink;
    ctx.stroke();

    // Seam spokes from pentagon vertices to perimeter
    for (let i = 0; i < 5; i++) {
      const a = (i * Math.PI * 2) / 5 - Math.PI / 2;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * innerR, Math.sin(a) * innerR);
      ctx.lineTo(
        Math.cos(a) * (BALL_RADIUS - 1),
        Math.sin(a) * (BALL_RADIUS - 1)
      );
      ctx.strokeStyle = colors.muted;
      ctx.globalAlpha = 0.65;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    ctx.restore();
  }, []);

  const stopLoop = useCallback(() => {
    if (rafIdRef.current !== null) {
      window.cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }
    ballRef.current.isMoving = false;
  }, []);

  const stepPhysics = useCallback(
    function step(now: number) {
      const dt = Math.min(0.033, (now - lastTimeRef.current) / 1000);
      lastTimeRef.current = now;

      const ball = ballRef.current;
      const { width } = sizeRef.current;
      const floorY = getFloorY();

      ball.vy += GRAVITY * dt;
      ball.vx *= Math.pow(AIR_DRAG, dt * 60);

      ball.x += ball.vx * dt;
      ball.y += ball.vy * dt;
      ball.angle += ball.omega * dt;

      // Left / right wall bounces
      const minX = BALL_RADIUS + 14;
      const maxX = width - BALL_RADIUS - 14;
      if (ball.x < minX) {
        ball.x = minX;
        ball.vx = Math.abs(ball.vx) * WALL_RESTITUTION;
        ball.omega = ball.vx / BALL_RADIUS;
      } else if (ball.x > maxX) {
        ball.x = maxX;
        ball.vx = -Math.abs(ball.vx) * WALL_RESTITUTION;
        ball.omega = ball.vx / BALL_RADIUS;
      }

      // Ceiling soft clamp
      const minY = BALL_RADIUS + 8;
      if (ball.y < minY) {
        ball.y = minY;
        ball.vy = Math.abs(ball.vy) * 0.45;
      }

      // Floor collision (resets active juggle streak)
      const restY = floorY - BALL_RADIUS;
      if (ball.y >= restY) {
        ball.y = restY;

        if (ball.inAir && touchesRef.current > 0) {
          touchesRef.current = 0;
          setTouches(0);
        }
        ball.inAir = false;

        if (Math.abs(ball.vy) > 65) {
          ball.vy = -ball.vy * FLOOR_RESTITUTION;
          ball.vx *= FLOOR_FRICTION;
          ball.omega = ball.vx / BALL_RADIUS;
        } else {
          ball.vy = 0;
          ball.vx *= 0.84;
          ball.omega = ball.vx / BALL_RADIUS;
        }
      }

      drawFrame();

      const isSettled =
        Math.abs(ball.y - restY) < 0.5 &&
        Math.abs(ball.vy) < 4 &&
        Math.abs(ball.vx) < 4;

      if (isSettled) {
        ball.y = restY;
        ball.vy = 0;
        ball.vx = 0;
        ball.omega = 0;
        ball.inAir = false;
        ball.isMoving = false;
        rafIdRef.current = null;
        drawFrame();
        return;
      }

      rafIdRef.current = window.requestAnimationFrame(step);
    },
    [drawFrame, getFloorY]
  );

  const startLoopIfIdle = useCallback(() => {
    if (rafIdRef.current !== null) return;
    ballRef.current.isMoving = true;
    lastTimeRef.current = performance.now();
    rafIdRef.current = window.requestAnimationFrame(stepPhysics);
  }, [stepPhysics]);

  // Sync palette with theme switches
  useEffect(() => {
    paletteRef.current = readThemePalette();
    drawFrame();
  }, [theme, drawFrame]);

  // Pause & settle cleanly when Calm Mode is enabled
  useEffect(() => {
    if (calmMode) {
      stopLoop();
      const restY = getFloorY() - BALL_RADIUS;
      ballRef.current = {
        ...ballRef.current,
        y: restY,
        vx: 0,
        vy: 0,
        omega: 0,
        inAir: false,
        isMoving: false,
      };
      drawFrame();
    }
  }, [calmMode, drawFrame, getFloorY, stopLoop]);

  // Responsive canvas sizing + DPR crispness
  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const width = Math.max(260, Math.floor(rect.width));
      const height = 220;
      const dpr = Math.min(2, window.devicePixelRatio || 1);

      sizeRef.current = { width, height };
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      const ball = ballRef.current;
      const clampedX = Math.min(
        width - BALL_RADIUS - 16,
        Math.max(BALL_RADIUS + 16, ball.x || width / 2)
      );
      ball.x = ball.isMoving ? clampedX : width / 2;
      if (!ball.isMoving) {
        ball.y = height - 16 - BALL_RADIUS;
      }

      paletteRef.current = readThemePalette();
      drawFrame();
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(container);

    return () => {
      observer.disconnect();
      stopLoop();
      if (milestoneTimerRef.current !== null) {
        window.clearTimeout(milestoneTimerRef.current);
      }
    };
  }, [drawFrame, stopLoop]);

  const handleCanvasPointerDown = useCallback(
    (event: PointerEvent<HTMLCanvasElement>) => {
      if (calmMode) return;
      const canvas = canvasRef.current;
      if (!canvas) return;

      const rect = canvas.getBoundingClientRect();
      const clickX = event.clientX - rect.left;
      const clickY = event.clientY - rect.top;

      const ball = ballRef.current;
      const dist = Math.hypot(clickX - ball.x, clickY - ball.y);

      if (dist <= BALL_RADIUS + HIT_PADDING) {
        const dx = (ball.x - clickX) * KICK_X_FACTOR;
        ball.vx = Math.max(-420, Math.min(420, ball.vx * 0.25 + dx));
        ball.vy = KICK_VY;
        ball.omega = (ball.x - clickX) * 0.22;
        ball.inAir = true;

        const nextTouches = touchesRef.current + 1;
        touchesRef.current = nextTouches;
        setTouches(nextTouches);

        if (nextTouches > bestRef.current) {
          bestRef.current = nextTouches;
          setSessionBest(nextTouches);
        }

        const milestone = getMilestoneMessage(nextTouches);
        if (milestone) {
          setMilestoneBanner(milestone);
          if (milestoneTimerRef.current !== null) {
            window.clearTimeout(milestoneTimerRef.current);
          }
          milestoneTimerRef.current = window.setTimeout(() => {
            setMilestoneBanner(null);
          }, 2200);
        }

        startLoopIfIdle();
      }
    },
    [calmMode, startLoopIfIdle]
  );

  const handleReset = useCallback(() => {
    stopLoop();
    touchesRef.current = 0;
    setTouches(0);
    setMilestoneBanner(null);
    ballRef.current = {
      x: sizeRef.current.width / 2,
      y: getFloorY() - BALL_RADIUS,
      vx: 0,
      vy: 0,
      angle: 0,
      omega: 0,
      isMoving: false,
      inAir: false,
    };
    drawFrame();
  }, [drawFrame, getFloorY, stopLoop]);

  return (
    <div className="mt-4 flex flex-col gap-3">
      <div
        ref={containerRef}
        className="relative overflow-hidden rounded-xl border border-hairline bg-canvas/85"
      >
        {/* Muted tabular-nums background watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-5 z-0 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 px-4 font-mono text-xs tabular-nums tracking-[0.14em] text-muted/45 sm:text-sm"
        >
          <span>CURRENT: {String(touches).padStart(3, '0')}</span>
          <span className="text-hairline-strong">|</span>
          <span>NEJAD&apos;S PR: {NEJAD_PR}</span>
        </div>

        {/* Milestone Telemetry Celebration */}
        {milestoneBanner && (
          <motion.div
            initial={calmMode ? { opacity: 0 } : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            className="pointer-events-none absolute top-12 left-1/2 z-20 -translate-x-1/2 inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-border)] bg-accent-soft px-3 py-0.5 font-mono text-[10px] font-medium tabular-nums text-accent"
          >
            <Trophy className="h-3 w-3" aria-hidden="true" />
            <span>{milestoneBanner}</span>
          </motion.div>
        )}

        <canvas
          ref={canvasRef}
          onPointerDown={handleCanvasPointerDown}
          aria-label="Interactive football juggling physics canvas. Click or tap the ball to kick it upward."
          className={cn(
            'relative z-10 block w-full touch-manipulation select-none',
            calmMode ? 'cursor-default opacity-80' : 'cursor-pointer'
          )}
        />

        {calmMode && (
          <div className="pointer-events-none absolute inset-x-4 bottom-6 z-20 flex justify-center">
            <span className="rounded-full border border-hairline bg-surface/90 px-3 py-1 font-mono text-[10px] text-muted">
              Calm Mode active &mdash; physics loop paused at 0% CPU
            </span>
          </div>
        )}
      </div>

      {/* Bottom Telemetry Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tabular-nums text-muted">
        <div className="flex flex-wrap items-center gap-3">
          <span>
            Session Best:{' '}
            <strong className="font-medium text-ink">
              {String(sessionBest).padStart(3, '0')}
            </strong>
          </span>
          <span aria-hidden="true" className="text-hairline-strong">
            &middot;
          </span>
          <span>
            {calmMode
              ? 'Static Resting State'
              : 'Tap off-center to steer spin & arc · 0% CPU when idle'}
          </span>
        </div>

        <motion.button
          type="button"
          onClick={handleReset}
          whileTap={calmMode ? undefined : { scale: 0.96 }}
          transition={snappySpring}
          className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-hairline bg-canvas px-2.5 py-1 text-[10px] text-muted hover:border-hairline-strong hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <RotateCcw className="h-2.5 w-2.5" aria-hidden="true" />
          <span>Reset</span>
        </motion.button>
      </div>
    </div>
  );
}
