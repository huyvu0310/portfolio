"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/** Thin gradient bar at the very top tracking page scroll progress. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 40,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-accent shadow-[0_0_8px_var(--glow)]"
      style={{ scaleX }}
    />
  );
}
