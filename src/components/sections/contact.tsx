"use client";

import { useState } from "react";
import { profile } from "@/data/portfolio-data";
import { Reveal } from "../reveal";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable — ignore */
    }
  };

  return (
    <section id="contact">
      <div className="mx-auto max-w-5xl px-5 py-24 text-center">
        <Reveal>
          <p className="mb-2 font-mono text-xs font-medium uppercase tracking-[0.16em] text-accent">
            07 — Contact
          </p>
          <h2 className="text-balance text-3xl font-bold tracking-tight md:text-5xl">
            Let&apos;s build something together
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-muted">
            Open to senior engineering and technical lead roles. Reach out and
            I&apos;ll get back to you shortly.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 font-mono text-[13px] font-bold text-background shadow-lg shadow-accent/20 transition-transform hover:-translate-y-0.5"
            >
              <i aria-hidden className="ri-mail-send-line" /> {profile.email}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-5 py-3 font-mono text-[13px] font-medium transition-colors hover:border-accent/50 hover:text-accent"
            >
              <i aria-hidden className={copied ? "ri-check-line" : "ri-file-copy-line"} />
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted">
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-accent"
            >
              <i aria-hidden className="ri-github-line text-accent" /> GitHub
            </a>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-accent"
            >
              <i aria-hidden className="ri-linkedin-box-line text-accent" /> LinkedIn
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
