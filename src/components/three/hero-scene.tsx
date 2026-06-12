"use client";

import { Float } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import type { Mesh } from "three";

/** Slowly tumbling accent-colored icosahedron pair (wireframe + glass core). */
function AccentShape() {
  const outer = useRef<Mesh>(null);

  useFrame((_, delta) => {
    if (!outer.current) return;
    // Clamp: first delta after a frameloop pause can be huge (tab refocus).
    const d = Math.min(delta, 0.05);
    outer.current.rotation.x += d * 0.12;
    outer.current.rotation.y += d * 0.18;
  });

  return (
    <Float speed={1.3} rotationIntensity={0.5} floatIntensity={1.1}>
      <group position={[2.3, 0.2, 0]}>
        <mesh ref={outer}>
          <icosahedronGeometry args={[1.7, 1]} />
          <meshStandardMaterial color="#ff7338" wireframe transparent opacity={0.5} />
        </mesh>
        <mesh scale={0.62}>
          <icosahedronGeometry args={[1.7, 0]} />
          <meshStandardMaterial
            color="#ff8a2b"
            metalness={0.35}
            roughness={0.3}
            transparent
            opacity={0.28}
          />
        </mesh>
      </group>
    </Float>
  );
}

/**
 * Hero WebGL layer. Pauses its render loop when the tab is hidden or the
 * hero has scrolled out of view. Purely decorative (aria-hidden).
 */
export default function HeroScene() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [running, setRunning] = useState(true);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    let inView = true;
    const update = () => setRunning(inView && !document.hidden);

    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      update();
    });
    io.observe(el);
    document.addEventListener("visibilitychange", update);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  return (
    <div ref={wrapRef} aria-hidden className="pointer-events-none absolute inset-0">
      <Canvas
        dpr={[1, 2]}
        frameloop={running ? "always" : "never"}
        camera={{ position: [0, 0, 6], fov: 45 }}
        gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      >
        <ambientLight intensity={0.7} />
        <directionalLight position={[4, 4, 6]} intensity={1.1} />
        <AccentShape />
      </Canvas>
    </div>
  );
}
