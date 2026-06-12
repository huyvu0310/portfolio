"use client";

import dynamic from "next/dynamic";
import { useCanRender3d } from "@/lib/use-can-render-3d";
import { ParticleNetwork } from "../particle-network";

/**
 * Lazy WebGL island: three/R3F live in their own chunk, fetched only when a
 * capable desktop actually mounts the scene. Everyone else (mobile, reduced
 * motion, no WebGL, SSR) gets the 2D particle canvas.
 */
// loading: null — the always-mounted ParticleNetwork below already covers
// the gap while the three.js chunk loads (avoids two stacked canvases).
const HeroScene = dynamic(() => import("./hero-scene"), {
  ssr: false,
  loading: () => null,
});

export function Hero3D() {
  const can3d = useCanRender3d();
  if (!can3d) return <ParticleNetwork />;
  return (
    <>
      {/* particles stay underneath — the 3D shape composes on top */}
      <ParticleNetwork />
      <HeroScene />
    </>
  );
}
