# Phase 03 — Scroll Storytelling & Interactive Timeline

**Context:** [plan.md](plan.md) · depends on [phase-01](phase-01-motion-foundation.md) · existing: `experience.tsx` (static border-l timeline), `hero.tsx` background layers

## Overview
- **Priority:** P2
- **Status:** ✅ complete (260612)
- **Description:** Add scroll-linked depth — subtle parallax on hero background layers + a progress-drawn experience timeline whose connector line fills as you scroll past each role. Heading text-reveal animations. Zero new deps (framer `useScroll`/`useTransform`).

## Key insights
- Experience already uses a `border-l` line + dots — perfect skeleton. Overlay a second absolutely-positioned `scaleY` line bound to section `scrollYProgress` (transform-origin top). Dots light up as the fill passes them.
- Hero has 3 stacked bg layers (grid, particles, glow) — different `y` parallax rates create depth cheaply.
- Text-reveal: split heading into spans, stagger via existing variants (DRY with phase-01). Keep to section headings only (not body) for scan speed.

## Requirements
- Functional: hero grid + glow translate at differing rates on scroll (particles stay — canvas already animated).
- Functional: experience connector line draws top→bottom tied to section scroll progress; dots transition inactive→accent as fill reaches them.
- Functional: `SectionHeading` gains optional per-word/char reveal.
- Non-functional: all `scrollYProgress`-driven transforms hardware-accelerated; no scroll listeners in React state.
- a11y: reduced-motion → no parallax, line is fully drawn statically, heading renders normally.

## Related code files
- **Modify:** `src/components/section-heading.tsx` (optional `animate` prop → split-text reveal using phase-01 variants).
- **Modify:** `src/components/sections/experience.tsx` (add scroll-progress fill line + reactive dots). If it crosses 200 LOC, extract `experience-timeline-line.tsx`.
- **Modify:** `src/components/sections/hero.tsx` (wrap bg layers in `motion.div` with `useScroll` parallax `y`).
- **Possibly create:** `src/components/sections/experience-timeline-line.tsx` (keep experience.tsx <200 LOC).

## Implementation steps
1. Add parallax to hero bg layers via `useScroll({target, offset})` + `useTransform`; gate on reduced-motion.
2. Build progress-fill line for experience: `useScroll` over the section ref → `scaleY` overlay line.
3. Make dots reactive to fill progress (index-based threshold or per-dot `useInView`).
4. Add `animate` text-reveal to `SectionHeading`; apply to 2–3 hero/section headings only.
5. `npm run build`.

## Todo
- [x] Hero bg parallax (reduced-motion gated)
- [x] Experience scroll-progress fill line
- [x] Reactive timeline dots
- [x] SectionHeading text-reveal opt-in
- [x] build green

## Success criteria
- Timeline line fills smoothly in sync with scroll; static & complete under reduced-motion.
- Parallax adds depth without nausea (small ranges, ≤60px).
- No CLS; static prerender intact.
- JS delta < ~1KB gz.

## Risk assessment
| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|------------|
| Parallax causes motion sickness | Med | Med | Small offsets; honor reduced-motion strictly |
| Scroll-fill math off on variable-height roles | Med | Low | Bind to section progress, not fixed px; test 2–5 roles |
| Text-reveal hurts LCP on hero h1 | Med | Med | Don't reveal hero h1 (it's LCP); apply to below-fold headings only |

## Rollback
Remove parallax wrappers and the overlay line; experience reverts to static `border-l`. SectionHeading `animate` defaults off.
