# Phase 05 — Theme-Toggle View Transition + Optional Smooth Scroll

**Context:** [plan.md](plan.md) · independent (uses phase-01 reduced-motion hook) · existing: `theme-toggle.tsx`, `theme-provider.tsx`, `globals.css` (`body` 0.3s color transition), `html { scroll-behavior: smooth }`

## Overview
- **Priority:** P3
- **Status:** ✅ complete (260612)
- **Description:** Upgrade theme switch to a circular View-Transition ripple emanating from the toggle button (native API, progressive enhancement). Optionally add Lenis smooth scroll — gated behind an a11y/owner decision.

## Key insights
- View Transitions API is native (Chrome/Edge/Safari TP). `document.startViewTransition` + a clip-path circle keyframe = the popular "ripple reveal" theme switch. **Progressive enhancement**: unsupported browsers just get the current instant 0.3s fade — no breakage.
- Must capture click coordinates to set the ripple origin (CSS vars `--ripple-x/--ripple-y`).
- Lenis (`lenis@^1.3`, import `lenis/react`) gives momentum scroll, but **hijacks native scroll** — a genuine a11y concern (scroll-anchoring, find-in-page, reduced-motion users). Recommend: ship ONLY if owner accepts trade-off; always disable under `prefers-reduced-motion`; keep `scroll-behavior: smooth` as the no-dep baseline. Default recommendation = **skip Lenis** (KISS/YAGNI) unless owner wants the premium feel.

## Requirements
- Functional: theme toggle triggers circular reveal from button location when `startViewTransition` supported.
- Functional (optional): Lenis-driven momentum scroll integrated with framer `useScroll` (lenis raf → no double-driving).
- Non-functional: feature-detect View Transitions; fallback path unchanged.
- a11y: reduced-motion → skip view-transition animation (instant theme swap); Lenis disabled entirely; navbar anchor links still jump correctly; `scrollIntoView` still works.

## Related code files
- **Create:** `src/lib/view-transition-theme.ts` (wrap setTheme in startViewTransition w/ origin coords + feature detection + reduced-motion guard).
- **Modify:** `theme-toggle.tsx` (call wrapper, pass click coords).
- **Modify:** `globals.css` (`::view-transition-*` keyframes using `--ripple-x/--ripple-y` clip-path; respect reduced-motion media query).
- **Optional create:** `src/components/smooth-scroll-provider.tsx` (`ReactLenis` wrapper, reduced-motion + owner-gated) — only if Lenis approved.
- **Optional modify:** `layout.tsx` (wrap children) and phase-03 `useScroll` calls (point at Lenis scroller).

## Implementation steps
1. Build `view-transition-theme.ts` with feature detection + reduced-motion bail.
2. Wire `theme-toggle.tsx` to pass `event.clientX/Y`; set CSS vars.
3. Add `::view-transition-new(root)` clip-path circle keyframes in globals.css; `@media (prefers-reduced-motion: reduce)` disables.
4. Cross-browser check (Chromium ripple; Firefox = instant fallback, verify no errors).
5. **Decision gate:** if owner approves Lenis → `npm i lenis`, add provider, reconcile with phase-03 scroll; else stop.
6. `npm run build`.

## Todo
- [x] view-transition-theme util (detect + reduced-motion)
- [x] theme-toggle passes coords
- [x] view-transition keyframes in globals.css
- [x] Fallback verified (Firefox/unsupported)
- [x] DECISION: Lenis SKIPPED (owner, 260612)
- [skipped] Lenis provider (owner declined)
- [x] build green

## Success criteria
- Theme switch ripples from button on supported browsers; instant-swaps elsewhere with no console errors.
- Reduced-motion: instant theme change, no Lenis.
- If Lenis shipped: anchor nav + back-to-top + section observers still work; JS delta ~6KB gz. If skipped: ~0.5KB.

## Risk assessment
| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|------------|
| Lenis breaks navbar IntersectionObserver / anchor jumps | Med | High | Reconcile observers with Lenis scroller; regression-test nav; prefer skipping Lenis |
| View Transition flashes/janks on slow theme paint | Low | Med | Keep transition short (~400ms); test dark↔light |
| Lenis hurts a11y (find-in-page, screen readers) | Med | High | Hard gate on reduced-motion; make it owner-opt-in; keep native baseline |
| SSR: `document` access | Low | Med | Guard all calls client-side (`"use client"`, effect/handler only) |

## Rollback
View transition: remove wrapper, `setTheme` direct (current behavior). Lenis: delete provider + uninstall; `scroll-behavior: smooth` baseline remains.
