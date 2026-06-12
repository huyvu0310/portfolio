"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import type { ReactNode } from "react";
import { useReducedMotion } from "@/lib/use-reduced-motion";

/** Max tilt in degrees — subtle by design. */
const MAX_DEG = 6;

/**
 * CSS 3D pointer tilt (no WebGL): the card leans toward the cursor and
 * springs flat on leave. Mouse-only; inert for touch and reduced motion.
 */
export function Tilt({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const spring = { stiffness: 200, damping: 20 };
  const rotateX = useSpring(useTransform(py, [0, 1], [MAX_DEG, -MAX_DEG]), spring);
  const rotateY = useSpring(useTransform(px, [0, 1], [-MAX_DEG, MAX_DEG]), spring);

  return (
    <div style={{ perspective: 900 }} className={className}>
      <motion.div
        className="h-full"
        style={
          reduced
            ? undefined
            : { rotateX, rotateY, transformStyle: "preserve-3d" }
        }
        onPointerMove={(e) => {
          if (reduced || e.pointerType !== "mouse") return;
          const r = e.currentTarget.getBoundingClientRect();
          px.set((e.clientX - r.left) / r.width);
          py.set((e.clientY - r.top) / r.height);
        }}
        onPointerLeave={() => {
          px.set(0.5);
          py.set(0.5);
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}
