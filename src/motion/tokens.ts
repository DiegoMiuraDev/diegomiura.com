/**
 * Single source of truth for motion. CSS mirrors these in tokens.css
 * (--ease-out / --ease-apple), Framer consumes the arrays, GSAP consumes
 * the registered CustomEase names.
 */

export const bezier = {
  /** Long, soft deceleration — entrances and reveals. */
  out: [0.22, 1, 0.36, 1],
  /** Apple's standard curve — UI state changes. */
  standard: [0.25, 0.1, 0.25, 1],
  /** Symmetric — anchor scrolling, loops. */
  inOut: [0.65, 0, 0.35, 1],
} as const;

export const ease = {
  out: "motion.out",
  standard: "motion.standard",
  inOut: "motion.inOut",
} as const;

export const duration = {
  fast: 0.25,
  base: 0.6,
  reveal: 0.9,
  intro: 1.1,
  scroll: 1.1,
} as const;

export const distance = {
  /** Vertical travel for reveals (px). Small on purpose. */
  reveal: 24,
  intro: 16,
} as const;

export const stagger = {
  tight: 0.06,
  base: 0.09,
} as const;

export const spring = {
  pill: { type: "spring", stiffness: 420, damping: 36, mass: 0.9 },
} as const;

/** Hero word swap: time each word stays on screen, and the crossfade length. */
export const cycle = {
  hold: 2.1,
  swap: 0.55,
} as const;

/** Ambient orb loops (seconds). Co-prime-ish so the motion never visibly repeats. */
export const orb = {
  intro: 2.4,
  float: 6.5,
  breathe: 4.8,
  swirl: 46,
  swirlAlt: 71,
  lightX: 9,
  lightY: 6.2,
  haze: 17,
} as const;

export const media = {
  motion: "(prefers-reduced-motion: no-preference)",
  reduce: "(prefers-reduced-motion: reduce)",
  mobileNav: "(max-width: 720px)",
} as const;
