import type { Transition, Variants } from 'framer-motion';

/**
 * Duration scale (seconds) following Phase 1 guidelines:
 * - Micro-interactions: 150–200ms
 * - Standard transitions: 200–300ms
 * - Larger transitions: 400–600ms
 * - Ambient animations: 8–15s
 */
export const MOTION_DURATION = {
  micro: 0.16,
  fast: 0.2,
  standard: 0.28,
  large: 0.5,
  ambient: 12,
} as const;

/**
 * Natural easing curves (Stripe/Apple inspired deceleration)
 */
export const MOTION_EASE = {
  standard: [0.22, 1, 0.36, 1] as const,
  enter: [0.16, 1, 0.3, 1] as const,
  exit: [0.4, 0, 1, 1] as const,
} as const;

export const SPRING_SNAPPY: Transition = {
  type: 'spring',
  stiffness: 440,
  damping: 32,
  mass: 0.8,
};

export const SPRING_SOFT: Transition = {
  type: 'spring',
  stiffness: 280,
  damping: 26,
  mass: 0.9,
};

/* Core Reusable Variants */

export const fadeInVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: MOTION_DURATION.standard, ease: MOTION_EASE.enter },
  },
  exit: {
    opacity: 0,
    transition: { duration: MOTION_DURATION.fast, ease: MOTION_EASE.exit },
  },
};

export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: MOTION_DURATION.large, ease: MOTION_EASE.enter },
  },
  exit: {
    opacity: 0,
    y: 10,
    transition: { duration: MOTION_DURATION.fast, ease: MOTION_EASE.exit },
  },
};

export const staggerContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.04,
    },
  },
};

export const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: MOTION_DURATION.standard, ease: MOTION_EASE.enter },
  },
};

export const scaleInVariants: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: MOTION_DURATION.standard, ease: MOTION_EASE.enter },
  },
  exit: {
    opacity: 0,
    scale: 0.96,
    transition: { duration: MOTION_DURATION.micro, ease: MOTION_EASE.exit },
  },
};

export const slideFromRightVariants: Variants = {
  hidden: { opacity: 0, x: 24 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: MOTION_DURATION.standard, ease: MOTION_EASE.enter },
  },
  exit: {
    opacity: 0,
    x: 16,
    transition: { duration: MOTION_DURATION.fast, ease: MOTION_EASE.exit },
  },
};

export const slideFromBottomVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: MOTION_DURATION.standard, ease: MOTION_EASE.enter },
  },
  exit: {
    opacity: 0,
    y: 16,
    transition: { duration: MOTION_DURATION.fast, ease: MOTION_EASE.exit },
  },
};

export const hoverLiftProps = {
  whileHover: { y: -3, transition: { duration: MOTION_DURATION.fast, ease: MOTION_EASE.standard } },
  whileTap: { y: 0, scale: 0.99, transition: { duration: MOTION_DURATION.micro } },
};

export const buttonPressProps = {
  whileTap: { scale: 0.975, transition: { duration: 0.1, ease: MOTION_EASE.standard } },
};

export const modalBackdropVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: MOTION_DURATION.fast, ease: MOTION_EASE.enter },
  },
  exit: {
    opacity: 0,
    transition: { duration: MOTION_DURATION.micro, ease: MOTION_EASE.exit },
  },
};

export const modalPanelVariants: Variants = {
  hidden: { opacity: 0, scale: 0.96, y: 12 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: MOTION_DURATION.standard, ease: MOTION_EASE.enter },
  },
  exit: {
    opacity: 0,
    scale: 0.97,
    y: 8,
    transition: { duration: MOTION_DURATION.micro, ease: MOTION_EASE.exit },
  },
};

export const dropdownVariants: Variants = {
  hidden: { opacity: 0, y: -6, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: MOTION_DURATION.micro, ease: MOTION_EASE.enter },
  },
  exit: {
    opacity: 0,
    y: -4,
    scale: 0.98,
    transition: { duration: 0.12, ease: MOTION_EASE.exit },
  },
};

export const pageTransitionVariants: Variants = {
  initial: { opacity: 0, y: 12 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: MOTION_DURATION.large, ease: MOTION_EASE.enter },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: MOTION_DURATION.fast, ease: MOTION_EASE.exit },
  },
};

