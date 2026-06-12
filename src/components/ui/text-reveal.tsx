"use client";

import { motion } from "framer-motion";
import { EASE_OUT_EXPO, staggerContainer } from "@/lib/motion-variants";
import { useReducedMotion } from "@/lib/use-reduced-motion";

const word = {
  hidden: { y: "110%" },
  visible: { y: "0%", transition: { duration: 0.5, ease: EASE_OUT_EXPO } },
};

/** Word-by-word rise reveal for headings. Reduced motion → plain text. */
export function TextReveal({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const reduced = useReducedMotion();
  if (reduced) return <span className={className}>{text}</span>;

  return (
    <motion.span
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={staggerContainer(0.06)}
    >
      {text.split(" ").map((w, i, arr) => (
        <span key={i} className="inline-block overflow-hidden align-bottom">
          <motion.span className="inline-block" variants={word}>
            {w}
            {/* \u00A0: a plain space would collapse inside inline-block */}
            {i < arr.length - 1 ? "\u00A0" : null}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}
