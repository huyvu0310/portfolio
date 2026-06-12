"use client";

import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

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

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      aria-label="Toggle color theme"
      onClick={() => setTheme(isDark ? "light" : "dark")}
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
