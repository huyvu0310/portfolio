"use client";

import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useTransform,
} from "framer-motion";
import { useEffect, useRef } from "react";
import { EASE_OUT_EXPO } from "@/lib/motion-variants";
import { parseStat } from "@/lib/parse-stat";
import { useReducedMotion } from "@/lib/use-reduced-motion";

/**
 * Animates a stat string ("6+", "99.9%") from 0 to its value on first
 * in-view. Non-numeric stats ("AWS") render as-is. Reduced motion → final
 * value immediately.
 */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduced = useReducedMotion();
  const parsed = parseStat(value);

  const count = useMotionValue(0);
  const display = useTransform(count, (v) =>
    parsed ? `${v.toFixed(parsed.decimals)}${parsed.suffix}` : value
  );

  const target = parsed?.value ?? 0;
  useEffect(() => {
    if (!inView || target === 0) return;
    if (reduced) {
      count.set(target);
      return;
    }
    const controls = animate(count, target, {
      duration: 1.4,
      ease: EASE_OUT_EXPO,
    });
    return () => controls.stop();
  }, [inView, reduced, target, count]);

  if (!parsed) return <span ref={ref}>{value}</span>;
  return <motion.span ref={ref}>{display}</motion.span>;
}
