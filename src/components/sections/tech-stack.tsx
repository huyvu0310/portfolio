import { skillGroups } from "@/data/portfolio-data";
import { Reveal } from "../reveal";
import { SectionHeading } from "../section-heading";

export function TechStack() {
  return (
    <section id="skills" className="border-y border-border bg-card/40">
      <div className="mx-auto max-w-5xl px-5 py-24">
        <SectionHeading eyebrow="02 — Skills" title="Tech stack" />

        <div className="grid gap-8 md:grid-cols-3">
          {skillGroups.map((group, i) => (
            <Reveal key={group.title} delay={i * 0.08}>
              <div className="h-full rounded-2xl border border-border bg-card p-6">
                <h3 className="mb-4 flex items-center gap-2.5 text-sm font-semibold uppercase tracking-wider text-muted">
                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-accent-soft text-base text-accent">
                    <i aria-hidden className={group.icon} />
                  </span>
                  {group.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-border bg-background px-3 py-1.5 text-sm font-medium transition-colors hover:border-accent/40 hover:text-accent"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
