"use client";

import { useSyncExternalStore } from "react";

let cached: boolean | null = null;

/** One-time WebGL capability probe (cached — context creation is costly). */
function probeWebgl(): boolean {
  if (cached !== null) return cached;
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") ?? canvas.getContext("webgl");
    cached = Boolean(gl);
    // Release the probe context — the page only needs the boolean.
    (gl as WebGLRenderingContext | null)
      ?.getExtension("WEBGL_lose_context")
      ?.loseContext();
  } catch {
    cached = false;
  }
  return cached;
}

const emptySubscribe = () => () => {};

/** SSR-safe WebGL support flag (false on the server). */
export function useWebglSupported(): boolean {
  return useSyncExternalStore(emptySubscribe, probeWebgl, () => false);
}
