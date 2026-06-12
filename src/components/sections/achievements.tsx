import { achievements } from "@/data/portfolio-data";
import { Reveal } from "../reveal";
import { SectionHeading } from "../section-heading";

export function Achievements() {
  return (
    <section id="achievements" className="border-y border-border bg-card/40">
      <div className="mx-auto max-w-5xl px-5 py-24">
        <SectionHeading
          eyebrow="04 — Highlights"
          title="Notable technical achievements"
        />

        <div className="grid gap-4 sm:grid-cols-2">
          {achievements.map((a, i) => (
            <Reveal key={a.title} delay={(i % 2) * 0.08}>
              <div className="flex h-full gap-4 rounded-2xl border border-border bg-card p-6 transition-colors hover:border-accent/40">
                <span
                  className="grid h-12 w-12 shrink-0 place-items-center rounded-xl text-2xl"
                  style={{
                    color: a.color,
                    background: `color-mix(in srgb, ${a.color} 10%, transparent)`,
                  }}
                >
                  <i aria-hidden className={a.icon} />
                </span>
                <div>
                  <h3 className="font-bold">{a.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {a.desc}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
