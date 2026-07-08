import type { Experience } from "@/data/portfolio-data";
import { Reveal } from "./reveal";
import { Spotlight } from "./ui/spotlight";

/**
 * Night Ops "service history": each engagement is a log-style record —
 * amber mono period + cyan mono stack in the left rail, company/role and
 * impact bullets on the right. No timeline rail; the periods carry order.
 */
export function ExperienceTimeline({
  items,
}: {
  items: readonly Experience[];
}) {
  return (
    <div className="space-y-4">
      {items.map((exp) => (
        <Reveal key={exp.company}>
          <Spotlight
            as="article"
            className="grid gap-x-8 gap-y-3 rounded-xl border border-border bg-card p-5 transition-colors hover:border-accent/40 sm:p-6 md:grid-cols-[160px_1fr]"
          >
            {/* left rail: when + with what */}
            <div className="flex flex-row flex-wrap items-baseline gap-x-4 gap-y-2 font-mono text-xs md:flex-col md:items-start">
              <span className="whitespace-nowrap text-accent-2">{exp.period}</span>
              {exp.tech && (
                <span className="leading-relaxed text-accent/80 md:mt-2">
                  {exp.tech.join(" · ")}
                </span>
              )}
            </div>

            {/* right: engagement record */}
            <div>
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                <h3 className="text-lg font-bold tracking-tight">{exp.company}</h3>
                <p className="text-sm font-medium text-accent">{exp.role}</p>
              </div>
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
                    <span aria-hidden className="select-none text-accent">
                      ›
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Spotlight>
        </Reveal>
      ))}
    </div>
  );
}
