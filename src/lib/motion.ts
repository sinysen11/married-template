import type { Transition, Variants } from "motion/react";

/** Signature easing: a slow, silk-like deceleration. */
export const EASE_ELEGANT = [0.22, 1, 0.36, 1] as const;
export const EASE_SOFT = [0.45, 0, 0.2, 1] as const;

export const softSpring: Transition = {
  type: "spring",
  stiffness: 70,
  damping: 18,
  mass: 1,
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 1, ease: EASE_ELEGANT },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 1.2, ease: EASE_ELEGANT } },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 1.1, ease: EASE_ELEGANT },
  },
};

export const stagger = (staggerChildren = 0.12, delayChildren = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren, delayChildren } },
});
