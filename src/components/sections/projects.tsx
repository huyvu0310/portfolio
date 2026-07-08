"use client";

import Image from "next/image";
import { useCallback, useState } from "react";
import { projects, type Project } from "@/data/portfolio-data";
import { ProjectModal } from "../project-modal";
import { Reveal } from "../reveal";
import { SectionHeading } from "../section-heading";
import { TechBadge } from "../tech-badge";
import { Spotlight } from "../ui/spotlight";
import { Tilt } from "../ui/tilt";

/** Cover with per-project hue — real image when provided, tinted monogram otherwise. */
function ProjectCover({ project }: { project: Project }) {
  return (
    <div
      className="relative flex h-32 items-center justify-center overflow-hidden"
      style={{
        // Covers stay light "screen" panels in both themes — most project
        // logos are dark wordmarks that would vanish on the night-ops bg.
        background: `linear-gradient(135deg, color-mix(in srgb, ${project.color} 14%, #f3f6fa), color-mix(in srgb, ${project.color} 5%, #f3f6fa))`,
      }}
    >
      {project.image ? (
        <Image
          src={project.image}
          alt={`${project.name} cover`}
          fill
          sizes="(min-width: 640px) 50vw, 100vw"
          // contain, not cover: covers are wordmark logos that must never crop
          className="object-contain p-5"
        />
      ) : (
        <span
          className="text-5xl font-bold"
          style={{ color: `color-mix(in srgb, ${project.color} 45%, transparent)` }}
        >
          {project.name.replace(/[^A-Za-z]/g, "").slice(0, 2)}
        </span>
      )}
      <span className="absolute right-4 top-4 rounded-full bg-[#101d30]/70 px-3 py-1 font-mono text-[11px] text-white backdrop-blur">
        {project.role}
      </span>
    </div>
  );
}

function TechBadges({ tech }: { tech: readonly string[] }) {
  return (
    <div className="mt-4 flex flex-wrap gap-1.5">
      {tech.map((t) => (
        <TechBadge key={t} name={t} size="sm" />
      ))}
    </div>
  );
}

/** Invisible stretched trigger making the whole card open the case study. */
function CardTrigger({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <button
      type="button"
      aria-label={`Open ${project.name} case study`}
      onClick={onOpen}
      className="absolute inset-0 z-10 cursor-pointer rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
    />
  );
}

const caseStudyHint = (
  <span className="mt-3 inline-flex items-center gap-1 font-mono text-xs font-medium text-accent opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">
    Case study <i aria-hidden className="ri-arrow-right-line" />
  </span>
);

export function Projects() {
  const featured = projects.filter((p) => p.featured);
  const more = projects.filter((p) => !p.featured);
  const [selected, setSelected] = useState<Project | null>(null);
  // Stable callback so the modal's focus trap doesn't re-run on re-renders.
  const closeModal = useCallback(() => setSelected(null), []);

  return (
    <section id="projects" className="border-y border-border bg-card/40">
      <div className="mx-auto max-w-5xl px-5 py-24">
      <SectionHeading eyebrow="04 — Work" title="Featured projects" animate />

      <div className="grid gap-6 sm:grid-cols-2">
        {featured.map((p, i) => (
          <Reveal key={p.name} delay={(i % 2) * 0.08} variant="scale" className="h-full">
            <Tilt className="h-full">
            <Spotlight
              as="article"
              className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:border-accent/40"
            >
              <CardTrigger project={p} onOpen={() => setSelected(p)} />
              <ProjectCover project={p} />

              <div className="flex flex-1 flex-col p-6">
                <div className="mb-2 flex items-center justify-between gap-3">
                  <h3 className="text-lg font-semibold">{p.name}</h3>
                  {p.teamSize && (
                    <span className="shrink-0 text-xs text-muted">
                      <i aria-hidden className="ri-team-line mr-1" />
                      Team {p.teamSize}
                    </span>
                  )}
                </div>

                <p className="flex-1 text-sm leading-relaxed text-muted">
                  {p.blurb}
                </p>

                <TechBadges tech={p.tech} />
                {caseStudyHint}
              </div>
            </Spotlight>
            </Tilt>
          </Reveal>
        ))}
      </div>

      {/* Compact cards for integration & platform work */}
      {more.length > 0 && (
        <>
          <Reveal className="mb-6 mt-14">
            <h3 className="text-xl font-bold tracking-tight">
              More projects & integrations
            </h3>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {more.map((p, i) => (
              <Reveal key={p.name} delay={(i % 2) * 0.08}>
                <article className="group relative flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-0.5 hover:border-accent/40">
                  <CardTrigger project={p} onOpen={() => setSelected(p)} />
                  <div className="mb-2 flex items-start justify-between gap-3">
                    <h4 className="flex items-center gap-2 font-semibold">
                      <span
                        aria-hidden
                        className="h-2.5 w-2.5 shrink-0 rounded-full"
                        style={{ background: p.color }}
                      />
                      {p.name}
                    </h4>
                    <span className="shrink-0 rounded-full border border-border bg-background px-2.5 py-0.5 font-mono text-[11px] text-muted">
                      {p.role}
                    </span>
                  </div>
                  <p className="flex-1 text-sm leading-relaxed text-muted">
                    {p.blurb}
                  </p>
                  <TechBadges tech={p.tech} />
                  {caseStudyHint}
                </article>
              </Reveal>
            ))}
          </div>
        </>
      )}

      <ProjectModal project={selected} onClose={closeModal} />
      </div>
    </section>
  );
}
