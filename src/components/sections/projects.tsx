import Image from "next/image";
import { projects, type Project } from "@/data/portfolio-data";
import { Reveal } from "../reveal";
import { SectionHeading } from "../section-heading";
import { TechBadge } from "../tech-badge";

/** Cover with per-project hue — real image when provided, tinted monogram otherwise. */
function ProjectCover({ project }: { project: Project }) {
  return (
    <div
      className="relative flex h-32 items-center justify-center overflow-hidden"
      style={{
        background: `linear-gradient(135deg, color-mix(in srgb, ${project.color} 16%, transparent), color-mix(in srgb, ${project.color} 5%, transparent), transparent)`,
      }}
    >
      {project.image ? (
        <Image
          src={project.image}
          alt={`${project.name} cover`}
          fill
          sizes="(min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
      ) : (
        <span
          className="text-5xl font-bold"
          style={{
            color: `color-mix(in srgb, ${project.color} 45%, transparent)`,
          }}
        >
          {project.name.replace(/[^A-Za-z]/g, "").slice(0, 2)}
        </span>
      )}
      <span className="absolute right-4 top-4 rounded-full border border-border bg-background/70 px-3 py-1 text-xs text-muted backdrop-blur">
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

export function Projects() {
  const featured = projects.filter((p) => p.featured);
  const more = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="mx-auto max-w-5xl px-5 py-24">
      <SectionHeading eyebrow="03 — Work" title="Featured projects" />

      <div className="grid gap-6 sm:grid-cols-2">
        {featured.map((p, i) => (
          <Reveal key={p.name} delay={(i % 2) * 0.08}>
            <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-1 hover:border-accent/40">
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
              </div>
            </article>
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
                <article className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-0.5 hover:border-accent/40">
                  <div className="mb-2 flex items-start justify-between gap-3">
                    <h4 className="flex items-center gap-2 font-semibold">
                      <span
                        aria-hidden
                        className="h-2.5 w-2.5 shrink-0 rounded-full"
                        style={{ background: p.color }}
                      />
                      {p.name}
                    </h4>
                    <span className="shrink-0 rounded-full border border-border bg-background px-2.5 py-0.5 text-xs text-muted">
                      {p.role}
                    </span>
                  </div>
                  <p className="flex-1 text-sm leading-relaxed text-muted">
                    {p.blurb}
                  </p>
                  <TechBadges tech={p.tech} />
                </article>
              </Reveal>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
