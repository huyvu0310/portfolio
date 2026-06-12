import { experiences } from "@/data/portfolio-data";
import { ExperienceTimeline } from "../experience-timeline";
import { SectionHeading } from "../section-heading";

export function Experience() {
  return (
    <section id="experience">
      <div className="mx-auto max-w-5xl px-5 py-24">
        <SectionHeading eyebrow="03 — Career" title="Experience" animate />
        <ExperienceTimeline items={experiences} />
      </div>
    </section>
  );
}
