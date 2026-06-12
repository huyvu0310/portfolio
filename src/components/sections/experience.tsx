import { experiences } from "@/data/portfolio-data";
import { Reveal } from "../reveal";
import { SectionHeading } from "../section-heading";

export function Experience() {
  return (
    <section id="experience">
      <div className="mx-auto max-w-5xl px-5 py-24">
        <SectionHeading eyebrow="05 — Career" title="Experience" />

        <div className="relative ml-2 border-l border-border pl-8">
          {experiences.map((exp, i) => (
            <Reveal key={exp.company} delay={i * 0.05}>
              <div className="relative pb-12 last:pb-0">
                {/* timeline dot */}
                <span className="absolute -left-[2.6rem] top-1.5 grid h-4 w-4 place-items-center rounded-full border-2 border-accent bg-background">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                </span>

                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="text-lg font-semibold">{exp.company}</h3>
                  <span className="text-sm text-muted">{exp.period}</span>
                </div>
                <p className="mt-0.5 text-sm font-medium text-accent">{exp.role}</p>

                <ul className="mt-3 space-y-2">
                  {exp.points.map((point) => (
                    <li
                      key={point}
                      className="flex gap-2 text-sm leading-relaxed text-muted"
                    >
                      <i aria-hidden className="ri-arrow-right-s-line mt-0.5 shrink-0 text-accent" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
