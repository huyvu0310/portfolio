"use client";

import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { themeRipple } from "@/lib/view-transition-theme";

const emptySubscribe = () => () => {};

/** Light/dark toggle button. Renders a stable placeholder until mounted. */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  // true on the client after hydration, false during SSR — avoids theme mismatch
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const reduced = useReducedMotion();
  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      aria-label="Toggle color theme"
      onClick={(e) => {
        // Keyboard "clicks" report (0,0) — ripple from the button instead.
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.detail === 0 ? rect.left + rect.width / 2 : e.clientX;
        const y = e.detail === 0 ? rect.top + rect.height / 2 : e.clientY;
        themeRipple(x, y, () => setTheme(isDark ? "light" : "dark"), reduced);
      }}
      className="grid h-9 w-9 place-items-center rounded-full border border-border bg-card text-foreground/80 transition-colors hover:text-accent hover:border-accent/40"
    >
      {mounted ? (
        <i aria-hidden className={`text-lg ${isDark ? "ri-sun-line" : "ri-moon-line"}`} />
      ) : (
        <i aria-hidden className="ri-contrast-2-line text-lg" />
      )}
    </button>
  );
}
