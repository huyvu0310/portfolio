import { skillGroups } from "@/data/portfolio-data";
import { Reveal } from "../reveal";
import { SectionHeading } from "../section-heading";
import { TechBadge } from "../tech-badge";
import { TechOrbitCss } from "../tech-orbit-css";
import { Spotlight } from "../ui/spotlight";

export function TechStack() {
  return (
    <section id="skills" className="border-y border-border bg-card/40">
      <div className="mx-auto max-w-5xl px-5 py-24">
        <SectionHeading eyebrow="02 — Skills" title="Tech stack" />

        <TechOrbitCss />

        <div className="grid gap-8 md:grid-cols-3">
          {skillGroups.map((group, i) => (
            <Reveal key={group.title} delay={i * 0.08} variant="blur">
              <Spotlight className="h-full rounded-2xl border border-border bg-card p-6">
                <h3 className="mb-4 flex items-center gap-2.5 text-sm font-semibold uppercase tracking-wider text-muted">
                  <span
                    className="grid h-8 w-8 place-items-center rounded-lg text-base"
                    style={{
                      color: group.color,
                      background: `color-mix(in srgb, ${group.color} 10%, transparent)`,
                    }}
                  >
                    <i aria-hidden className={group.icon} />
                  </span>
                  {group.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <TechBadge key={skill} name={skill} />
                  ))}
                </div>
              </Spotlight>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
