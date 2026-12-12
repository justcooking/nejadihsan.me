import type { Transition } from 'motion/react';
import { usePreferences } from '../context/PreferencesContext';

/** Snappy tactile spring for buttons, pills, and micro-interactions */
export const snappySpring: Transition = {
  type: 'spring',
  stiffness: 420,
  damping: 32,
  mass: 0.8,
};

/** Gentle spring for larger cards, modals, and section reveals */
export const gentleSpring: Transition = {
  type: 'spring',
  stiffness: 240,
  damping: 28,
  mass: 1,
};

/** Restrained exponential ease-out curve for opacity and transform sweeps */
export const easeOutExpo: [number, number, number, number] = [0.16, 1, 0.3, 1];

/** Instant / gentle opacity-only fade used when Calm Mode is active */
export const calmTransition: Transition = {
  duration: 0.14,
  ease: 'easeOut',
};

export interface MotionHelpers {
  calmMode: boolean;
  snappy: Transition;
  gentle: Transition;
  fadeInUp: {
    initial: { opacity: number; y: number };
    animate: { opacity: number; y: number };
    transition: Transition;
  };
}

/**
 * Centralized motion hook that respects Calm Mode.
 * Only animates GPU-composited properties (`transform`, `opacity`).
 */
export function useMotionPreferences(): MotionHelpers {
  const { calmMode } = usePreferences();

  return {
    calmMode,
    snappy: calmMode ? calmTransition : snappySpring,
    gentle: calmMode ? calmTransition : gentleSpring,
    fadeInUp: {
      initial: { opacity: 0, y: calmMode ? 0 : 12 },
      animate: { opacity: 1, y: 0 },
      transition: calmMode
        ? calmTransition
        : { duration: 0.45, ease: easeOutExpo },
    },
  };
}
