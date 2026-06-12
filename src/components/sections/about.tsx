import { about } from "@/data/portfolio-data";
import { Reveal } from "../reveal";
import { SectionHeading } from "../section-heading";

export function About() {
  return (
    <section id="about" className="mx-auto max-w-5xl px-5 py-24">
      <SectionHeading eyebrow="01 — About" title="A bit about me" />

      <div className="grid gap-10 md:grid-cols-[2fr_3fr] md:gap-14">
        {/* Photo placeholder — swap for a real portrait later */}
        <Reveal>
          <div className="relative mx-auto w-full max-w-xs md:max-w-none">
            <div
              aria-hidden
              className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-accent-2/25 to-accent/10 blur-xl"
            />
            <div className="relative grid aspect-[4/5] place-items-center rounded-3xl border-2 border-dashed border-accent/30 bg-card text-center">
              <div className="px-6 text-muted">
                <i aria-hidden className="ri-user-smile-line text-5xl text-accent/50" />
                <p className="mt-3 text-sm font-medium">Photo coming soon</p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Prose */}
        <div className="space-y-5 self-center">
          {about.paragraphs.map((p, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <p className="leading-relaxed text-muted">{p}</p>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Focus areas */}
      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {about.focusAreas.map((f, i) => (
          <Reveal key={f.title} delay={i * 0.08}>
            <div className="flex h-full gap-4 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-accent/40">
              <span
                className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-xl"
                style={{
                  color: f.color,
                  background: `color-mix(in srgb, ${f.color} 10%, transparent)`,
                }}
              >
                <i aria-hidden className={f.icon} />
              </span>
              <div>
                <h3 className="font-bold">{f.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{f.desc}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
