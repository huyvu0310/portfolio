# Phase 06 — 3D Layer (LAST — site fully shippable without it)

**Context:** [plan.md](plan.md) · depends on [phase-01](phase-01-motion-foundation.md) (reduced-motion) + [phase-02](phase-02-micro-interactions.md) (pointer infra) · existing: `hero.tsx` (`ParticleNetwork`), `projects.tsx` (`ProjectCover`), `tech-stack.tsx`, `tech-icon-map.ts`

## Overview
- **Priority:** P3 (intentionally last — everything before it ships standalone)
- **Status:** ✅ complete (260612)
- **Description:** Add an optional WebGL layer: a hero 3D centerpiece, pointer-tilt project covers, and a 3D tech orbit/icon-cloud. Strictly lazy-loaded, SSR-safe, with mandatory mobile + reduced-motion + no-WebGL fallbacks.

## 3D approach decision (trade-offs)
| Option | Pros | Cons | Verdict |
|--------|------|------|---------|
| **React Three Fiber + drei** | React-idiomatic, declarative, drei helpers (Float, Environment, Html), fits component model | ~150KB+ gz (three core); learning/tuning cost | **CHOSEN** for hero centerpiece + tech orbit, lazy-loaded only |
| **CSS 3D transforms** | Zero JS deps, cheap, great for tilt/parallax | No real lighting/geometry | **CHOSEN** for project-card tilt (no WebGL needed) |
| **Spline embed** | No-code scenes, fast to author | Heavy iframe/runtime, less control, brand watermark, perf cost | Rejected (perf + control) |

**Versions (verified 2026-06):** `@react-three/fiber@^9` (pairs with React 19, supports 19.0–19.2), `@react-three/drei@^10` (10.7.x stable; v11 alpha exists — avoid), `three` (latest matching three peer). All loaded via `next/dynamic({ ssr: false })`.

## Key insights
- Project tilt needs NO WebGL → pure CSS `rotateX/Y` from pointer (reuse phase-02 pointer pattern). Cheapest win, do first within this phase.
- Hero: keep `ParticleNetwork` as the reduced-motion / no-WebGL / mobile fallback; mount R3F centerpiece only on capable desktop. Avoid double-rendering both heavy layers.
- Tech orbit can reuse `tech-icon-map` (drei `Html` or textured sprites). YAGNI check: if bundle/perf cost too high, ship CSS-only orbit instead — decide after measuring.
- Static prerender preserved: R3F island is `ssr:false`, so page HTML still prerenders; 3D hydrates client-side.

## Requirements
- Functional: CSS tilt on project covers (desktop/fine-pointer).
- Functional: hero R3F centerpiece (e.g. floating geometric/wireframe object themed to accent), lazy + intersection-gated mount.
- Functional: 3D (or CSS) tech orbit in/near Tech Stack.
- Non-functional: R3F chunks load only when needed; `<Suspense>` fallback = current static visuals; cap DPR (≤2), pause rAF when offscreen/tab hidden.
- a11y: reduced-motion OR mobile OR no-WebGL → fall back to existing 2D (particles / static cover / icon chips). 3D canvases `aria-hidden`. No keyboard traps.

## Related code files
- **Create:** `src/components/three/hero-scene.tsx` (R3F `<Canvas>` + drei `Float`/lights; accent-themed).
- **Create:** `src/components/three/hero-3d.tsx` (the `next/dynamic` ssr:false loader + capability gate + Suspense fallback to `ParticleNetwork`).
- **Create:** `src/components/three/tech-orbit.tsx` (+ dynamic loader) — or `src/components/tech-orbit-css.tsx` if CSS-only chosen.
- **Create:** `src/lib/use-webgl-supported.ts` + `src/lib/use-can-render-3d.ts` (combines WebGL + reduced-motion + pointer:fine + min-width).
- **Create:** `src/components/ui/tilt.tsx` (CSS 3D pointer tilt wrapper).
- **Modify:** `hero.tsx` (conditionally render `Hero3D` vs `ParticleNetwork`).
- **Modify:** `projects.tsx` (wrap `ProjectCover` in `Tilt`).
- **Modify:** `tech-stack.tsx` (mount orbit).
- **Modify:** `package.json` (three, @react-three/fiber, @react-three/drei).

## Implementation steps
1. CSS `Tilt` wrapper → apply to project covers (no WebGL). Ship/verify first.
2. `use-webgl-supported` + `use-can-render-3d` capability gates.
3. `npm i three @react-three/fiber@^9 @react-three/drei@^10`.
4. `hero-scene.tsx` + dynamic `hero-3d.tsx`; gate mount; Suspense fallback = `ParticleNetwork`.
5. Tech orbit — measure bundle/FPS; choose R3F vs CSS per YAGNI.
6. Offscreen/visibility rAF pause; DPR cap; verify mobile falls back to 2D.
7. `npm run build` — confirm 3D in separate chunk, base route JS unchanged, static prerender intact.

## Todo
- [x] CSS Tilt on project covers
- [x] WebGL + can-render-3d capability hooks
- [x] Install three/R3F/drei
- [x] Hero R3F scene + dynamic loader + Suspense fallback
- [x] Tech orbit (R3F or CSS per measurement)
- [x] Offscreen pause + DPR cap + mobile fallback
- [x] build: verify chunk isolation & prerender

## Success criteria
- Base route JS unchanged vs phase-05 (3D in lazy chunk only).
- Mobile / reduced-motion / no-WebGL → graceful 2D fallback, no errors.
- Hero 3D ≥ ~50fps mid-tier laptop; pauses offscreen/hidden.
- Static prerender preserved; `npm run build` clean.
- 3D chunk ~160KB gz, loaded on-demand only.

## Risk assessment
| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|------------|
| three bundle tanks perf budget (already 1.4MB woff) | High | High | Hard lazy-load ssr:false + intersection gate; never on mobile; measure before keeping orbit |
| R3F v9/drei 10 + React 19 edge incompat | Med | Med | Pin verified versions; avoid drei v11 alpha; smoke-test build early |
| 3D distracts recruiters / looks gimmicky | Med | Med | Subtle, on-brand accent geometry; fallback is the tasteful default |
| WebGL context loss / leaks | Low | Med | Dispose on unmount; cap DPR; pause rAF |
| Hydration mismatch from canvas | Low | Med | ssr:false guarantees client-only mount |

## Rollback
Largest blast radius — built last so revert is clean: remove `three/*` imports, drop dynamic mounts, uninstall 3 deps. Hero reverts to `ParticleNetwork`, covers to static, orbit to icon chips. No data changes.
