# Phase 04 — New Components

**Context:** [plan.md](plan.md) · depends on [phase-01](phase-01-motion-foundation.md) · existing: `about.tsx`, `projects.tsx` + `projects-data.ts`, `tech-stack.tsx`, `footer.tsx` (14 LOC stub), `tech-icon-map.ts`

## Overview
- **Priority:** P2
- **Status:** ✅ complete (260612)
- **Description:** Add scannable, content-rich UI: a continuous tech marquee, a bento-grid About layout, a project case-study modal, and a real footer. All framer/CSS — zero new deps.

## Key insights
- `tech-icon-map.ts` (66 techs, brand colors) is a ready-made data source for a marquee ticker — no new data.
- About is currently photo + prose + 3 cards in a plain grid. Bento = asymmetric tiles (photo, stat, focus areas, a "now" tile) — more visual interest, still data-driven.
- Projects have rich data (`blurb`, `tech`, `role`, `teamSize`, `color`) but only show a summary. A modal/detail surfaces full case-study without leaving the page (recruiter-friendly, no route nav). Use framer `AnimatePresence` + a shared layout id from the card cover for a polished open.
- Footer is a 14-line stub — upgrade to columns (nav, socials from `profile`, "built with" credits, back-to-top link).
- **Deferred (YAGNI):** GitHub stats widget (needs API/token — owner decision), testimonials (no content). Leave placeholders out unless owner confirms.

## Requirements
- Functional: marquee scrolls infinitely, pauses on hover, duplicates track for seamless loop; reversible rows optional.
- Functional: bento About preserves all current content; responsive single-column on mobile.
- Functional: project modal opens from card, traps focus, closes on Esc/backdrop, restores focus to trigger; shows full blurb, all tech, role, links (if added to data).
- Non-functional: modal is client-island; marquee CSS-animation-driven (no JS rAF).
- a11y: marquee `aria-hidden` decorative copy OR proper labelling; reduced-motion → marquee static & scrollable, modal opens without scale animation. Modal = `role="dialog"` `aria-modal`, focus trap, scroll-lock.

## Related code files
- **Create:** `src/components/tech-marquee.tsx` (consumes `tech-icon-map`).
- **Create:** `src/components/sections/about-bento.tsx` OR refactor `about.tsx` into bento (keep <200 LOC; extract tiles if needed).
- **Create:** `src/components/project-modal.tsx` (+ `src/components/ui/use-focus-trap.ts`).
- **Modify:** `projects.tsx` (card → opens modal; manage selected-project state).
- **Modify (optional, additive):** `projects-data.ts` — add optional `links`/`details` fields (back-compat, all optional).
- **Modify:** `footer.tsx` (real multi-column footer from `profile` data).
- **Modify:** `page.tsx` (place marquee, e.g. between Skills and Projects).

## Implementation steps
1. Build `tech-marquee.tsx`; insert as a thin band after Tech Stack.
2. Refactor About into bento tiles; verify all existing content retained.
3. Build `use-focus-trap` + `project-modal`; wire Projects cards to open it.
4. Optionally extend `projects-data.ts` with optional `links`/`details`.
5. Rebuild `footer.tsx` into columns.
6. `npm run build`; manual keyboard test of modal.

## Todo
- [x] Tech marquee (hover-pause, reduced-motion static)
- [x] Bento About (content parity)
- [x] Focus-trap hook
- [x] Project case-study modal
- [x] Footer upgrade
- [x] Optional projects-data links/details
- [x] build green + keyboard test

## Success criteria
- All current About/Projects content preserved (no data loss).
- Modal fully keyboard-operable; focus restored on close; body scroll locked while open.
- Marquee seamless loop, pauses on hover, static under reduced-motion.
- JS delta < ~4KB gz.

## Risk assessment
| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|------------|
| Modal focus trap / scroll-lock bugs | Med | High | Dedicated `use-focus-trap`; test Esc, Tab cycle, backdrop, restore |
| Bento breaks mobile readability | Med | Med | Mobile = single column stack; design mobile-first |
| Marquee duplicate content read by SR twice | Med | Low | `aria-hidden` on the visual track; keep skills list canonical in Tech Stack |
| about.tsx exceeds 200 LOC | Med | Low | Extract tile components |

## Rollback
Modal/marquee/footer are additive — remove mounts to revert. Bento: keep old `about.tsx` until bento verified, then swap in `page.tsx`. projects-data new fields optional → no breakage.
