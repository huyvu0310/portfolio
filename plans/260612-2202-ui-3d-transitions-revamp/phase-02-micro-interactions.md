# Phase 02 — Micro-Interactions

**Context:** [plan.md](plan.md) · depends on [phase-01](phase-01-motion-foundation.md) · existing: `hero.tsx`, `navbar.tsx`, project/about cards, `globals.css` (`.glass`, `--glow`)

## Overview
- **Priority:** P1
- **Status:** ✅ complete (260612)
- **Description:** Tactile polish — animated stat counters, magnetic CTA buttons, cursor-spotlight cards, a top scroll-progress bar, and a back-to-top button. All zero-dep (framer-motion + CSS).

## Key insights
- Hero stat cards (`about.highlights`) currently render static strings (e.g. "5+", "20+"). Counters need numeric + suffix parsing — keep parsing in a tiny util, not in data (data stays display-friendly).
- Spotlight = CSS radial-gradient following pointer via CSS custom props (`--mx/--my`) set on `pointermove`. Cheap, GPU-friendly, easy reduced-motion off.
- Scroll progress = framer `useScroll().scrollYProgress` → `scaleX` on a fixed bar. Hardware-accelerated in v12.

## Requirements
- Functional: counters animate on first in-view, respect numeric prefix/suffix (`"5+"`, `"99.9%"`).
- Functional: magnetic effect on primary CTAs (hero buttons) — pointer pulls button ≤6px; springs back.
- Functional: spotlight glow on cards (projects, focus, skill groups) — pointer-tracked accent radial.
- Functional: fixed scroll-progress bar under navbar; back-to-top FAB appears after 1 viewport.
- Non-functional: pointer effects desktop/fine-pointer only (`@media (pointer:fine)` / hover guard) — never on touch.
- a11y: reduced-motion → counters show final value instantly, magnetic disabled, spotlight static; back-to-top is a real `<button>` with label; progress bar `aria-hidden`.

## Related code files
- **Create:** `src/components/ui/count-up.tsx` (in-view animated number, framer `useInView` + `animate`).
- **Create:** `src/lib/parse-stat.ts` (split "5+" → {value:5, suffix:"+"}).
- **Create:** `src/components/ui/magnetic.tsx` (wrapper, pointer-fine + reduced-motion gated).
- **Create:** `src/components/ui/spotlight-card.tsx` (or a `.spotlight` CSS utility + thin wrapper — prefer CSS util for DRY).
- **Create:** `src/components/scroll-progress.tsx` (fixed top bar).
- **Create:** `src/components/back-to-top.tsx` (FAB).
- **Modify:** `hero.tsx` (counters in stat cards, magnetic CTAs).
- **Modify:** `projects.tsx`, `about.tsx`, `tech-stack.tsx` (spotlight on cards).
- **Modify:** `src/app/page.tsx` (mount ScrollProgress + BackToTop once).
- **Modify:** `globals.css` (`.spotlight` utility using `--mx/--my`, `--glow`).

## Implementation steps
1. `parse-stat.ts` + `count-up.tsx`; wire into hero stat cards.
2. `magnetic.tsx`; wrap the two hero CTA buttons (keep "Get in touch" plain to avoid overuse).
3. `.spotlight` CSS utility + minimal client wrapper that sets `--mx/--my`; apply to card grids.
4. `scroll-progress.tsx` + `back-to-top.tsx`; mount in `page.tsx`.
5. Verify all effects gated by `pointer:fine` and `use-reduced-motion`.
6. `npm run build`.

## Todo
- [x] parse-stat util + CountUp
- [x] Magnetic wrapper on hero CTAs
- [x] Spotlight utility + card application
- [x] ScrollProgress bar
- [x] BackToTop FAB
- [x] reduced-motion + touch guards verified
- [x] build green

## Success criteria
- Counters reach exact source values; no layout shift during count.
- Magnetic/spotlight inert on touch + reduced-motion.
- Progress bar tracks scroll; back-to-top scrolls smoothly and is keyboard-focusable.
- JS delta < ~3KB gz.

## Risk assessment
| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|------------|
| `pointermove` spotlight jank on low-end | Med | Med | Throttle via rAF; CSS-var write only (no React re-render) |
| Counter parse fails on odd formats ("24/7") | Med | Low | parse-stat falls back to rendering raw string |
| Magnetic feels gimmicky to recruiters | Low | Med | Tiny offset (≤6px), only on 1–2 primary CTAs |

## Rollback
Each piece is an isolated component; remove the mount in `page.tsx` and unwrap cards. No shared-state coupling.
