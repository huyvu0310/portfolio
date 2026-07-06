"use client";

import { flushSync } from "react-dom";

type ViewTransitionLike = {
  ready?: Promise<void>;
  finished?: Promise<void>;
};

type DocWithViewTransition = Document & {
  startViewTransition?: (callback: () => void) => ViewTransitionLike;
};

/**
 * Theme switch wrapped in a View Transition so CSS can reveal the new theme
 * as a circle expanding from the toggle button. Progressive enhancement:
 * unsupported browsers and reduced-motion users get an instant swap.
 */
export function themeRipple(
  x: number,
  y: number,
  applyTheme: () => void,
  reducedMotion: boolean
) {
  const doc = document as DocWithViewTransition;
  if (reducedMotion || typeof doc.startViewTransition !== "function") {
    applyTheme();
    return;
  }

  // Ripple must reach the farthest viewport corner from the click point.
  const radius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  );
  const root = document.documentElement;
  root.style.setProperty("--ripple-x", `${x}px`);
  root.style.setProperty("--ripple-y", `${y}px`);
  root.style.setProperty("--ripple-r", `${radius}px`);

  const transition = doc.startViewTransition(() => {
    // Snapshot must capture the post-theme DOM synchronously.
    flushSync(applyTheme);
  });
  // Rapid toggles / hidden tabs abort the transition — the theme is already
  // applied at that point, so swallow the rejection instead of leaking it.
  transition?.ready?.catch(() => {});
  transition?.finished?.catch(() => {});
}
