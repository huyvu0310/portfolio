"use client";

import { useSyncExternalStore } from "react";
import { useReducedMotion } from "./use-reduced-motion";
import { useWebglSupported } from "./use-webgl-supported";

/** 3D is desktop-only: wide viewport + mouse-grade pointer. */
const DESKTOP_QUERY = "(min-width: 1024px) and (pointer: fine)";

function subscribe(callback: () => void) {
  const mql = window.matchMedia(DESKTOP_QUERY);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

/**
 * Single gate for mounting WebGL scenes: capable GPU + desktop viewport +
 * motion-enabled user. SSR renders false → 2D fallback markup.
 */
export function useCanRender3d(): boolean {
  const desktop = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(DESKTOP_QUERY).matches,
    () => false
  );
  const webgl = useWebglSupported();
  const reduced = useReducedMotion();
  return desktop && webgl && !reduced;
}
