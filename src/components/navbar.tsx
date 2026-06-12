"use client";

import { useEffect, useState } from "react";
import { navLinks, profile } from "@/data/portfolio-data";
import { ThemeToggle } from "./theme-toggle";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("about");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in view.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    navLinks.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-border bg-background/80 backdrop-blur-md"
          : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto grid h-16 max-w-5xl grid-cols-[1fr_auto_1fr] items-center px-5">
        {/* Left: branded monogram + wordmark */}
        <a href="#hero" className="flex items-center gap-2 justify-self-start">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-accent-2 to-accent text-sm font-bold text-white">
            {(() => {
              const parts = profile.name.split(" ");
              return `${parts[0][0]}${parts[parts.length - 1][0]}`;
            })()}
          </span>
          <span className="text-base font-bold tracking-tight">
            {profile.name.split(" ").slice(-1)}
            <span className="text-accent">.</span>
          </span>
        </a>

        {/* Center: nav links (truly centered) */}
        <ul className="hidden items-center gap-7 justify-self-center md:flex">
          {navLinks.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={`text-sm transition-colors hover:text-accent ${
                  active === id ? "text-accent" : "text-muted"
                }`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right: actions */}
        <div className="flex items-center gap-2 justify-self-end">
          <ThemeToggle />
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((v) => !v)}
            className="grid h-9 w-9 place-items-center rounded-full border border-border bg-card text-foreground/80 md:hidden"
          >
            <i aria-hidden className={`text-lg ${menuOpen ? "ri-close-line" : "ri-menu-line"}`} />
          </button>
        </div>
      </nav>

      {/* Mobile dropdown */}
      {menuOpen && (
        <ul
          id="mobile-nav"
          className="flex flex-col gap-1 border-t border-border bg-background px-5 py-3 md:hidden"
        >
          {navLinks.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={() => setMenuOpen(false)}
                className={`block rounded-md px-2 py-2 text-sm transition-colors hover:bg-accent-soft ${
                  active === id ? "text-accent" : "text-muted"
                }`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
