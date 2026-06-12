import { certificates, education } from "@/data/portfolio-data";
import { Reveal } from "../reveal";
import { SectionHeading } from "../section-heading";

export function Education() {
  return (
    <section id="education" className="border-y border-border bg-card/40">
      <div className="mx-auto max-w-5xl px-5 py-24">
        <SectionHeading eyebrow="06 — Background" title="Education & certificates" />

      <div className="grid gap-6 md:grid-cols-2">
        <Reveal>
          <div className="flex h-full gap-4 rounded-2xl border border-border bg-card p-6">
            <i aria-hidden className="ri-graduation-cap-line mt-0.5 text-2xl text-accent" />
            <div>
              <h3 className="font-semibold">{education.school}</h3>
              <p className="mt-1 text-sm text-muted">{education.degree}</p>
              <p className="mt-1 text-sm text-muted">{education.period}</p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="flex h-full gap-4 rounded-2xl border border-border bg-card p-6">
            <i aria-hidden className="ri-award-line mt-0.5 text-2xl text-accent" />
            <div>
              <h3 className="font-semibold">Certifications</h3>
              <ul className="mt-2 space-y-1.5">
                {certificates.map((c) => (
                  <li key={c} className="flex items-center gap-2 text-sm text-muted">
                    <i aria-hidden className="ri-checkbox-circle-line text-accent" /> {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
        </div>
      </div>
    </section>
  );
}
