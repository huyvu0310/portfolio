"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { about, profile } from "@/data/portfolio-data";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { Hero3D } from "../three/hero-3d";
import { CountUp } from "../ui/count-up";
import { Magnetic } from "../ui/magnetic";

/** Parent orchestrates the stagger; children animate per `item`. */
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  // Reduced motion: entrance collapses to a plain fade (no slide).
  const item = reduced
    ? { hidden: { opacity: 0 }, show: { opacity: 1 } }
    : { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };

  // Parallax: bg layers drift at different rates as the hero scrolls away.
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
      className="relative flex min-h-screen items-center overflow-hidden px-5 pb-16 pt-28 lg:pt-16"
    >
      {/* layered background: grid + particles + warm glow (parallax depths) */}
      <motion.div
        aria-hidden
        className="absolute inset-0 bg-grid"
        style={{ y: reduced ? 0 : gridY }}
      />
      <Hero3D />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-1/4 h-[34rem] w-[34rem] rounded-full blur-[130px]"
        style={{ background: "var(--glow)", y: reduced ? 0 : glowY }}
      />

      <motion.div
        className="relative mx-auto grid w-full max-w-5xl items-center gap-12 lg:grid-cols-[1.2fr_1fr]"
        initial="hidden"
        animate="show"
        variants={container}
      >
        {/* ---------- Left: identity ---------- */}
        <div>
          <motion.p
            variants={item}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent-soft px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-accent"
          >
            <i aria-hidden className="ri-sparkling-2-fill" />
            {profile.title}
          </motion.p>

          <motion.h1
            variants={item}
            className="text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl"
          >
            {profile.name}
            <br />
            <span className="text-gradient">Built for scale.</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-md text-lg leading-relaxed text-muted"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            variants={item}
            className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted"
          >
            <span className="inline-flex items-center gap-1.5">
              <i aria-hidden className="ri-map-pin-line text-accent" /> {profile.location}
            </span>
            <span className="text-border">·</span>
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
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent-2 to-accent px-6 py-3 text-sm font-bold text-white shadow-lg shadow-accent/25 transition-transform hover:-translate-y-0.5"
              >
                Explore projects <i aria-hidden className="ri-arrow-right-line" />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href={profile.resumeUrl}
                download
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-bold transition-colors hover:border-accent/40 hover:text-accent"
              >
                <i aria-hidden className="ri-download-2-line" /> Download CV
              </a>
            </Magnetic>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-bold transition-colors hover:border-accent/40 hover:text-accent"
            >
              Get in touch
            </a>
          </motion.div>
        </div>

        {/* ---------- Right: glass stat cards ---------- */}
        <motion.div variants={item} className="grid grid-cols-2 gap-4">
          {about.highlights.map((h) => (
            <div key={h.label} className="glass rounded-2xl p-5">
              <p className="text-3xl font-bold text-gradient">
                <CountUp value={h.value} />
              </p>
              <p className="mt-1 text-sm text-muted">{h.label}</p>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
