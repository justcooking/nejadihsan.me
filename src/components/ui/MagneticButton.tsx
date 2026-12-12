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
