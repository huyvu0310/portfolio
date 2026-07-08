import { education } from "@/data/portfolio-data";
import { Reveal } from "../reveal";
import { SectionHeading } from "../section-heading";

export function Education() {
  return (
    <section id="education" className="border-y border-border bg-card/40">
      <div className="mx-auto max-w-5xl px-5 py-24">
        <SectionHeading eyebrow="06 — Background" title="Education" />

        <Reveal>
          <div className="flex max-w-2xl gap-4 rounded-2xl border border-border bg-card p-6">
            <i aria-hidden className="ri-graduation-cap-line mt-0.5 text-2xl text-accent" />
            <div>
              <h3 className="font-semibold">{education.school}</h3>
              <p className="mt-1 text-sm text-muted">{education.degree}</p>
              <p className="mt-1 font-mono text-xs text-accent-2">{education.period}</p>
              {/* extra credentials (language certificates, …) live in the same card */}
              <ul className="mt-3 space-y-1.5 border-t border-border pt-3">
                {education.extras.map((extra) => (
                  <li key={extra} className="flex items-center gap-2 text-sm text-muted">
                    <i aria-hidden className="ri-award-line text-accent" /> {extra}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
