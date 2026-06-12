"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { entrances, type EntranceVariant } from "@/lib/motion-variants";
import { useReducedMotion } from "@/lib/use-reduced-motion";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
  /** Entrance style — defaults to the original fade-rise. */
  variant?: EntranceVariant;
};

/** Scroll-into-view entrance. Reduced motion collapses to a plain fade. */
export function Reveal({
  children,
  delay = 0,
  className,
  variant = "rise",
}: RevealProps) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={entrances[reduced ? "fade" : variant]}
      custom={delay}
    >
      {children}
    </motion.div>
  );
}
