"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import type { Project } from "@/data/portfolio-data";
import { EASE_OUT_EXPO } from "@/lib/motion-variants";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { TechBadge } from "./tech-badge";
import { useFocusTrap } from "./ui/use-focus-trap";

/** Accessible project case-study dialog: focus-trapped, Esc/backdrop close. */
export function ProjectModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useFocusTrap(panelRef, project !== null, onClose);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[70] grid place-items-center p-4 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div
            aria-hidden
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={onClose}
          />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            tabIndex={-1}
            aria-label={`${project.name} case study`}
            initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
            className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border bg-card shadow-2xl"
          >
            {/* cover banner — only when the project has a real image */}
            {project.image && (
              <div
                className="relative h-44 w-full overflow-hidden"
                style={{
                  background: `linear-gradient(135deg, color-mix(in srgb, ${project.color} 14%, transparent), transparent)`,
                }}
              >
                <Image
                  src={project.image}
                  alt={`${project.name} logo`}
                  fill
                  sizes="(min-width: 672px) 672px, 100vw"
                  // contain, not cover: wordmark logos must stay fully visible
                  className="object-contain p-8"
                />
              </div>
            )}

            {/* tinted header */}
            <div
              className="flex items-start justify-between gap-4 p-6 pb-4"
              style={{
                background: `linear-gradient(135deg, color-mix(in srgb, ${project.color} 16%, transparent), transparent)`,
              }}
            >
              <div>
                <h3 className="text-2xl font-bold tracking-tight">
                  {project.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-accent">
                  {project.role}
                  {project.teamSize && (
                    <span className="text-muted"> · Team of {project.teamSize}</span>
                  )}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close case study"
                onClick={onClose}
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-border bg-background/70 text-muted transition-colors hover:border-accent/40 hover:text-accent"
              >
                <i aria-hidden className="ri-close-line text-lg" />
              </button>
            </div>

            <div className="space-y-5 p-6 pt-2">
              <p className="leading-relaxed text-muted">{project.blurb}</p>

              {project.details && (
                <ul className="space-y-2">
                  {project.details.map((d) => (
                    <li
                      key={d}
                      className="flex gap-2 text-sm leading-relaxed text-muted"
                    >
                      <i
                        aria-hidden
                        className="ri-check-line mt-0.5 shrink-0 text-accent"
                      />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <TechBadge key={t} name={t} size="sm" />
                ))}
              </div>

              {project.links && (
                <div className="flex flex-wrap gap-3 pt-1">
                  {project.links.map((l) => (
                    <a
                      key={l.url}
                      href={l.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
                    >
                      <i aria-hidden className="ri-external-link-line" />
                      {l.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
