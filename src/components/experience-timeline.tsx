"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import type { Experience } from "@/data/portfolio-data";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { Reveal } from "./reveal";

/**
 * Experience timeline whose connector line draws itself as the section
 * scrolls past; dots ignite when the fill reaches them. Reduced motion →
 * fully drawn static line.
 */
export function ExperienceTimeline({
  items,
}: {
  items: readonly Experience[];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.75", "end 0.55"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });

  return (
    <div ref={ref} className="relative ml-2 pl-8">
      {/* base line + scroll-drawn accent fill */}
      <span aria-hidden className="absolute left-0 top-0 h-full w-px bg-border" />
      <motion.span
        aria-hidden
        className="absolute left-0 top-0 h-full w-px origin-top bg-gradient-to-b from-accent-2 to-accent"
        style={{ scaleY: reduced ? 1 : scaleY }}
      />

      {items.map((exp) => (
        <Reveal key={exp.company}>
          <div className="relative pb-12 last:pb-0">
            {/* milestone marker — static gradient node centered on the line */}
            <span
              aria-hidden
              className="absolute -left-[3.125rem] top-0 grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-accent-2 to-accent text-base text-white shadow-lg shadow-accent/25 ring-4 ring-background"
            >
              <i className="ri-briefcase-4-line" />
            </span>

            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
              <h3 className="text-lg font-semibold">{exp.company}</h3>
              <span className="rounded-full border border-border bg-card px-3 py-0.5 text-xs font-medium text-muted">
                {exp.period}
              </span>
            </div>
            <p className="mt-0.5 text-sm font-medium text-accent">{exp.role}</p>
            {exp.note && (
              <p className="mt-0.5 text-xs italic text-muted">
                <i aria-hidden className="ri-information-line mr-1" />
                {exp.note}
              </p>
            )}

            <ul className="mt-3 space-y-2">
              {exp.points.map((point) => (
                <li
                  key={point}
                  className="flex gap-2 text-sm leading-relaxed text-muted"
                >
                  <i
                    aria-hidden
                    className="ri-arrow-right-s-line mt-0.5 shrink-0 text-accent"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
