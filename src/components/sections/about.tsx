import Image from "next/image";
import { about, profile } from "@/data/portfolio-data";
import { Reveal } from "../reveal";
import { SectionHeading } from "../section-heading";
import { Spotlight } from "../ui/spotlight";

/** Renders `**…**` spans from the data as accent-highlighted keywords. */
function Highlighted({ text }: { text: string }) {
  return (
    <>
      {text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
        i % 2 === 1 ? (
          <strong key={i} className="font-semibold text-accent">
            {part}
          </strong>
        ) : (
          part
        )
      )}
    </>
  );
}

/** Quick contact facts shown in the bento's bottom strip. */
const quickFacts = [
  { icon: "ri-map-pin-line", label: profile.location },
  { icon: "ri-mail-line", label: profile.email, href: `mailto:${profile.email}` },
  { icon: "ri-download-2-line", label: "Download CV", href: profile.resumeUrl },
] as const;

export function About() {
  return (
    <section id="about" className="mx-auto max-w-5xl px-5 py-24">
      <SectionHeading eyebrow="01 — About" title="A bit about me" />

      {/* Bento grid: photo | prose, focus tiles, quick facts */}
      <div className="grid gap-4 md:grid-cols-6">
        {/* Portrait — transparent cutout on an accent-gradient backdrop */}
        <Reveal variant="scale" className="md:col-span-2">
          <div className="relative h-full">
            <div
              aria-hidden
              className="absolute -inset-2 rounded-3xl bg-gradient-to-br from-accent-2/25 to-accent/10 blur-xl"
            />
            <div className="relative h-full min-h-80 overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-accent-soft to-card">
              {/* faint grid keeps the backdrop from reading flat */}
              <div aria-hidden className="absolute inset-0 bg-grid opacity-60" />
              {/* cutout fills the tile, anchored bottom so the body sits on the base */}
              <Image
                src={profile.photo}
                alt={`${profile.name}, ${profile.title}`}
                fill
                priority
                sizes="(min-width: 768px) 22rem, 80vw"
                className="object-cover object-bottom drop-shadow-xl"
              />
            </div>
          </div>
        </Reveal>

        {/* Prose tile — key facts highlighted for fast recruiter scanning */}
        <Reveal variant="left" className="md:col-span-4">
          <div className="h-full space-y-4 rounded-2xl border border-border bg-card p-6">
            {about.paragraphs.map((p, i) => (
              <p key={i} className="leading-relaxed text-muted">
                <Highlighted text={p} />
              </p>
            ))}
          </div>
        </Reveal>

        {/* Focus tiles */}
        {about.focusAreas.map((f, i) => (
          <Reveal key={f.title} delay={i * 0.08} className="md:col-span-2">
            <Spotlight className="flex h-full gap-4 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-accent/40">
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
            </Spotlight>
          </Reveal>
        ))}

        {/* Quick facts strip */}
        <Reveal variant="right" delay={0.16} className="md:col-span-6">
          <div className="flex h-full flex-wrap items-center justify-center gap-x-8 gap-y-2.5 rounded-2xl border border-border bg-card px-5 py-4">
            {quickFacts.map((f) =>
              "href" in f && f.href ? (
                <a
                  key={f.label}
                  href={f.href}
                  className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
                >
                  <i aria-hidden className={`${f.icon} text-accent`} /> {f.label}
                </a>
              ) : (
                <span
                  key={f.label}
                  className="inline-flex items-center gap-2 text-sm text-muted"
                >
                  <i aria-hidden className={`${f.icon} text-accent`} /> {f.label}
                </span>
              )
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
