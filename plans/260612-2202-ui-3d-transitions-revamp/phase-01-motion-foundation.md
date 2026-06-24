# Phase 01 — Motion Foundation & Section-Entrance Variety

**Context:** [plan.md](plan.md) · existing: `src/components/reveal.tsx`, `src/app/globals.css`, all `src/components/sections/*`

## Overview
- **Priority:** P1 (foundation — blocks 02, 03, 04, 06)
- **Status:** ✅ complete (260612)
- **Description:** Replace the single fade-rise used by every section with a small variant library, and centralize reduced-motion detection. Adds visual rhythm without new deps.

## Key insights
- Today `Reveal` is the ONLY entrance animation → every section reads identically. Variety = perceived richness at zero bundle cost.
- `ParticleNetwork` already reads `prefers-reduced-motion` inline; duplicating that logic everywhere violates DRY. Extract once.
- framer-motion@12 already installed — no new dep.

## Requirements
- Functional: `Reveal` gains a `variant` prop (`"rise" | "left" | "right" | "scale" | "blur"`), default `"rise"` (backwards-compatible — existing call sites unchanged).
- Functional: stagger helper for list/grid children (about focus cards, tech groups, project grid).
- Non-functional: reduced-motion → all variants collapse to instant opacity fade (no transform), single source of truth.
- a11y: no layout shift; `viewport={{ once: true }}` retained so content never disappears on scroll-up.

## Related code files
- **Create:** `src/lib/use-reduced-motion.ts` (SSR-safe `useSyncExternalStore` matchMedia hook).
- **Create:** `src/lib/motion-variants.ts` (exported `Variants` objects + `staggerContainer`).
- **Modify:** `src/components/reveal.tsx` (add `variant` prop, consume shared variants + reduced-motion hook).
- **Modify:** `src/components/particle-network.tsx` (use shared hook, drop inline matchMedia).
- **Modify (light):** `about.tsx`, `tech-stack.tsx`, `projects.tsx` — opt grids into varied/staggered entrances.
- **Modify:** `src/app/globals.css` — add `--ease-out-expo`, `--dur-*` token vars (additive).

## Implementation steps
1. Create `use-reduced-motion.ts` — returns boolean, SSR returns `false` (same pattern as `theme-toggle.tsx` `useSyncExternalStore`).
2. Create `motion-variants.ts` — define `rise/left/right/scale/blur` variants + `staggerContainer(stagger, delayChildren)`.
3. Refactor `Reveal` to pick variant by prop; when reduced-motion, swap to `{opacity}` only transition.
4. Point `ParticleNetwork` at the shared hook.
5. Apply tasteful variety: About prose `left`, focus cards staggered `rise`, Projects grid staggered `scale`, TechStack groups `blur`. Keep hero as-is (already custom).
6. `npm run build` — confirm static prerender + no type errors.

## Todo
- [x] use-reduced-motion hook
- [x] motion-variants library
- [x] Reveal variant prop (back-compat default)
- [x] ParticleNetwork uses shared hook
- [x] Apply variants to about/tech-stack/projects
- [x] globals.css easing/duration tokens
- [x] build green

## Success criteria
- Existing `<Reveal>` calls render identically (default = old behavior).
- At least 4 distinct entrance feels across sections.
- Reduced-motion: zero transforms, instant content presence.
- No new npm deps; build clean.

## Risk assessment
| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|------------|
| Over-animation makes scan feel busy | Med | Med | Limit to 1 variant per section; subtle distances (≤24px); `once:true` |
| Variant prop breaks existing call sites | Low | High | Default to `"rise"` = current behavior; no signature change for existing callers |
| Reduced-motion path missed in a variant | Low | Med | Single hook gate in `Reveal`, unit-test the boolean branch |

## Rollback
Revert `reveal.tsx` to current 25-line version; delete `src/lib/*`. Sections fall back to default import. No data/schema changes.
