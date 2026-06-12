import type { Variants } from "framer-motion";

/** Shared easing/duration so all entrances feel like one family. */
export const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;
const DURATION = 0.55;

/** Per-element transition; `custom` carries the per-call delay. */
const enter = (delay = 0) => ({
  duration: DURATION,
  ease: EASE_OUT_EXPO,
  delay,
});

export type EntranceVariant =
  | "rise"
  | "left"
  | "right"
  | "scale"
  | "blur"
  | "fade";

/**
 * Entrance variant library. All accept a numeric `custom` (delay in seconds)
 * via dynamic variants, so callers stagger without overriding transitions.
 */
export const entrances: Record<EntranceVariant, Variants> = {
  rise: {
    hidden: { opacity: 0, y: 24 },
    visible: (d: number = 0) => ({ opacity: 1, y: 0, transition: enter(d) }),
  },
  left: {
    hidden: { opacity: 0, x: -28 },
    visible: (d: number = 0) => ({ opacity: 1, x: 0, transition: enter(d) }),
  },
  right: {
    hidden: { opacity: 0, x: 28 },
    visible: (d: number = 0) => ({ opacity: 1, x: 0, transition: enter(d) }),
  },
  scale: {
    hidden: { opacity: 0, scale: 0.92 },
    visible: (d: number = 0) => ({
      opacity: 1,
      scale: 1,
      transition: enter(d),
    }),
  },
  blur: {
    hidden: { opacity: 0, filter: "blur(8px)" },
    visible: (d: number = 0) => ({
      opacity: 1,
      filter: "blur(0px)",
      transition: enter(d),
    }),
  },
  /** Reduced-motion fallback: opacity only, no transforms. */
  fade: {
    hidden: { opacity: 0 },
    visible: (d: number = 0) => ({
      opacity: 1,
      transition: { duration: 0.3, delay: d },
    }),
  },
};

/** Parent container that staggers `visible` across its variant children. */
export const staggerContainer = (
  stagger = 0.08,
  delayChildren = 0
): Variants => ({
  hidden: {},
  visible: {
    transition: { staggerChildren: stagger, delayChildren },
  },
});
