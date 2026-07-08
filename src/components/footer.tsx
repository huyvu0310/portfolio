import { navLinks, profile } from "@/data/portfolio-data";

const socials = [
  { icon: "ri-github-line", label: "GitHub", href: profile.socials.github },
  { icon: "ri-linkedin-box-line", label: "LinkedIn", href: profile.socials.linkedin },
  { icon: "ri-mail-line", label: "Email", href: `mailto:${profile.email}` },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-border bg-card/40">
      <div className="mx-auto grid max-w-5xl gap-10 px-5 py-12 sm:grid-cols-3">
        {/* Brand */}
        <div>
          <p className="flex items-center gap-2 text-base font-bold tracking-tight">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-accent font-mono text-sm font-bold text-background">
              VD
            </span>
            {profile.name}
            <span className="text-accent">.</span>
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            {profile.title} — {profile.location}.
          </p>
        </div>

        {/* Site nav */}
        <nav aria-label="Footer">
          <h3 className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.15em] text-muted">
            Explore
          </h3>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
            {navLinks.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="text-sm text-muted transition-colors hover:text-accent"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Connect */}
        <div>
          <h3 className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.15em] text-muted">
            Connect
          </h3>
          <ul className="space-y-2">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel={s.href.startsWith("http") ? "noreferrer" : undefined}
                  className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
                >
                  <i aria-hidden className={`${s.icon} text-accent`} /> {s.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={profile.resumeUrl}
                download
                className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
              >
                <i aria-hidden className="ri-download-2-line text-accent" /> Download CV
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-5 py-5 text-xs text-muted sm:flex-row">
          <p>
            © {new Date().getFullYear()} {profile.fullName}. All rights reserved.
          </p>
          <p>Built with Next.js, TypeScript, Tailwind &amp; Framer Motion.</p>
        </div>
      </div>
    </footer>
  );
}
