import { Reveal } from "./reveal";
import { TextReveal } from "./ui/text-reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  /** Opt-in word-by-word title reveal (keep off for above-the-fold headings). */
  animate?: boolean;
};

/** Consistent numbered/eyebrow heading used across sections. */
export function SectionHeading({
  eyebrow,
  title,
  animate = false,
}: SectionHeadingProps) {
  return (
    <Reveal className="mb-10 md:mb-14">
      <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-accent">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
        {animate ? <TextReveal text={title} /> : title}
      </h2>
    </Reveal>
  );
}
