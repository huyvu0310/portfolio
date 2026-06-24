---
title: "Portfolio Visual Revamp — Richer UI, 3D & Advanced Transitions"
description: "Incremental upgrade adding 3D centerpiece, scroll storytelling, micro-interactions, and new components to Vu Duong's portfolio."
status: completed
priority: P2
effort: 26h
branch: main
tags: [frontend, nextjs, react-three-fiber, framer-motion, animation, ui]
created: 2026-06-12
---

# Portfolio Visual Revamp

Visual overhaul of the Next.js 16 / React 19 portfolio: more components, optional 3D, and richer transitions — without sacrificing recruiter scan speed, mobile UX, a11y, or the already-strained perf budget.

## Guiding constraints
- **Shippable after every phase** — each phase lands independently, no big-bang.
- **a11y mandatory** — every motion/3D feature has a `prefers-reduced-motion` fallback; ARIA preserved.
- **Perf budget** — devicon woff already costs 1.4MB. Heavy deps (R3F ~150KB gz) MUST be route/interaction lazy-loaded via `next/dynamic({ ssr: false })`. Each phase states JS delta.
- **KISS/YAGNI/DRY** — prefer zero-dep CSS/framer solutions when quality is equal. Keep files <200 LOC; modularize.
- **Data-driven** — content stays in `src/data`.

## Library decisions (verified 2026-06)
- `framer-motion@^12.40.0` — ALREADY INSTALLED. Powers most transitions; no new dep needed for scroll/parallax/counters/text-reveal.
- `@react-three/fiber@^9` + `@react-three/drei@^10` + `three` — React 19 compatible (R3F v9 pairs with React 19; drei 10.7.x stable). Only for the 3D phase, lazy-loaded.
- `lenis@^1.3` (`lenis/react`) — optional smooth scroll. Weigh a11y; gate behind reduced-motion. Studio-freight pkg retired — use `lenis`.
- View Transitions API — native, zero-dep, progressive-enhancement for theme ripple.

## Phases (in shippable order)

| # | Phase | Priority | New deps | JS delta (gz) | Status |
|---|-------|----------|----------|---------------|--------|
| 01 | Motion foundation & section-entrance variety | P1 | none | ~0 | ✅ done |
| 02 | Micro-interactions (counters, magnetic btn, spotlight, scroll progress, back-to-top) | P1 | none | ~3KB | ✅ done |
| 03 | Scroll storytelling & interactive timeline | P2 | none | ~1KB | ✅ done |
| 04 | New components (tech marquee, bento About, project case-study modal, footer) | P2 | none | ~4KB | ✅ done |
| 05 | Theme-toggle View Transition ripple + optional Lenis smooth scroll | P3 | lenis (opt) | ~6KB if Lenis | ✅ done |
| 06 | 3D layer (hero centerpiece + tilt cards + tech orbit) | P3 | three, @react-three/fiber, @react-three/drei | ~160KB (lazy, off main route cost) | ✅ done |

## Dependency graph
- 01 → blocks 02, 03 (shared motion variants/tokens).
- 02 independent of 03/04 after 01.
- 04 depends on 01 (uses variants); modal independent.
- 05 independent (theme + scroll infra).
- 06 depends on 01 (reduced-motion hook) and 02 (tilt uses pointer infra); LAST so site is fully shippable without 3D.

## Cross-cutting deliverables (built in Phase 01, reused everywhere)
- `src/lib/use-reduced-motion.ts` — SSR-safe hook (single source of truth).
- `src/lib/motion-variants.ts` — shared entrance variants (fade-rise, fade-left, scale-in, stagger).
- Extend `globals.css` tokens only additively (no breaking changes to existing vars).

## Detailed phases
- [phase-01-motion-foundation.md](phase-01-motion-foundation.md)
- [phase-02-micro-interactions.md](phase-02-micro-interactions.md)
- [phase-03-scroll-storytelling-timeline.md](phase-03-scroll-storytelling-timeline.md)
- [phase-04-new-components.md](phase-04-new-components.md)
- [phase-05-theme-transition-smooth-scroll.md](phase-05-theme-transition-smooth-scroll.md)
- [phase-06-3d-layer.md](phase-06-3d-layer.md)

## Success criteria (whole plan)
- `npm run build` clean; static prerender preserved (3D is client-only island).
- Lighthouse mobile perf ≥ existing baseline ±5; no CLS regressions.
- All motion respects `prefers-reduced-motion`; keyboard nav & ARIA intact.
- Recruiter scan path (hero → projects → contact) still ≤ 3 scrolls to value.

## Unresolved questions
- GitHub stats widget needs an API/token decision — deferred (YAGNI); not in scope unless owner confirms.
- Testimonials: placeholder only, real content TBD by owner.
- Smooth scroll (Lenis) is opt-in — owner to confirm acceptance of the a11y trade-off before Phase 05 ships it.

## Owner decisions (locked 2026-06-12)
- **Lenis smooth scroll: SKIPPED** — native scrolling + CSS smooth-behavior. Phase 05 scope = View Transition theme ripple only (zero deps).
- **GitHub stats widget: DEFERRED** — revisit once real GitHub URL confirmed.
- **Testimonials: SKIPPED** — no real quotes; add when available.
- **Tech orbit: measure-first** — Phase 06 prototypes CSS-only; upgrade to R3F only if visually underwhelming.

## Completion notes (260612)
- All 6 phases implemented + code-reviewed (1 High false-positive on nbsp, 5 Medium fixed: hero reduced-motion fade, smooth-scroll gating, particle resize repaint, orbit static fallback, Hero3D double-canvas; Lows applied: keyboard ripple origin, focus-trap hardening, WebGL probe release, delta clamp, scrollbar-gutter)
- Lenis skipped per owner decision; tech orbit shipped CSS-only (R3F upgrade not needed)
- Verified: build+lint green, Puppeteer interaction suite (modal a11y, theme ripple, 3D mount, 0 console errors)
- Deps added: three@0.184, @react-three/fiber@9.6.1, @react-three/drei@10.7.7 (lazy chunk, desktop-only)
