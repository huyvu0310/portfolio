"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { profile } from "@/data/portfolio-data";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { HeroArchitectureDiagram } from "../hero-architecture-diagram";
import { Magnetic } from "../ui/magnetic";

/** Parent orchestrates the stagger; children animate per `item`. */
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

/** Telemetry shown in the status strip — the hero's "vital signs". */
const vitals = [
  { label: "UPTIME", value: "6+ YRS" },
  { label: "TEAM LED", value: "16" },
  { label: "REGION", value: "DA NANG · VN" },
];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  // Reduced motion: entrance collapses to a plain fade (no slide).
  const item = reduced
    ? { hidden: { opacity: 0 }, show: { opacity: 1 } }
    : { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };

  // Parallax: grid + glow drift at different rates as the hero scrolls away.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const gridY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const glowY = useTransform(scrollYProgress, [0, 1], [0, -50]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex min-h-screen flex-col overflow-hidden pt-16"
    >
      {/* layered background: ops grid + cyan glow (parallax depths) */}
      <motion.div
        aria-hidden
        className="absolute inset-0 bg-grid"
        style={{ y: reduced ? 0 : gridY }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-1/4 h-[34rem] w-[34rem] rounded-full blur-[130px]"
        style={{ background: "var(--glow)", y: reduced ? 0 : glowY }}
      />

      {/* ---------- Status strip: the site's vital signs ---------- */}
      <div className="relative border-b border-border bg-card/40 backdrop-blur-sm">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-5 py-2.5 font-mono text-[11px] tracking-[0.08em] text-muted">
          <span className="inline-flex items-center">
            <span
              aria-hidden
              className="mr-2 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-ok shadow-[0_0_8px_var(--ok)] motion-reduce:animate-none"
            />
            ALL SYSTEMS NOMINAL
          </span>
          <span className="hidden gap-x-5 sm:inline-flex">
            {vitals.map((v) => (
              <span key={v.label}>
                {v.label} <em className="not-italic text-accent">{v.value}</em>
              </span>
            ))}
          </span>
        </div>
      </div>

      <motion.div
        className="relative mx-auto grid w-full max-w-5xl flex-1 items-center gap-12 px-5 pb-16 pt-14 lg:grid-cols-[1.15fr_1fr] lg:pt-6"
        initial="hidden"
        animate="show"
        variants={container}
      >
        {/* ---------- Left: identity ---------- */}
        <div>
          <motion.p
            variants={item}
            className="mb-5 font-mono text-xs font-medium uppercase tracking-[0.16em] text-accent"
          >
            {profile.title}
          </motion.p>

          <motion.h1
            variants={item}
            className="text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl"
          >
            {profile.name}
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-3 max-w-lg text-2xl font-semibold leading-snug tracking-tight text-muted sm:text-3xl"
          >
            I keep large systems fast, cheap, and{" "}
            <span className="text-gradient">boring</span>.
          </motion.p>

          <motion.p
            variants={item}
            className="mt-5 max-w-md text-[15px] leading-relaxed text-muted"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            variants={item}
            className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-muted"
          >
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-accent"
            >
              <i aria-hidden className="ri-mail-line text-accent" /> {profile.email}
            </a>
          </motion.div>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
            <Magnetic>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 font-mono text-[13px] font-bold text-background shadow-lg shadow-accent/20 transition-transform hover:-translate-y-0.5"
              >
                view work <i aria-hidden className="ri-arrow-right-line" />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href={profile.resumeUrl}
                download
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-6 py-3 font-mono text-[13px] font-medium transition-colors hover:border-accent/50 hover:text-accent"
              >
                <i aria-hidden className="ri-download-2-line" /> download cv
              </a>
            </Magnetic>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-6 py-3 font-mono text-[13px] font-medium transition-colors hover:border-accent/50 hover:text-accent"
            >
              get in touch
            </a>
          </motion.div>
        </div>

        {/* ---------- Right: what I build, as a live schematic ---------- */}
        <motion.div variants={item} className="hidden justify-self-center sm:block lg:justify-self-end">
          <HeroArchitectureDiagram />
        </motion.div>
      </motion.div>
    </section>
  );
}
