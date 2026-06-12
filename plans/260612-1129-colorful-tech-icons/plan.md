# Colorful UI + Tech Icons Plan

**Status:** ✅ Complete (260612) | **Mode:** auto (autonomous session)

## UI scan findings (screenshots: .claude/chrome-devtools/screenshots/)
- Entire site monochrome warm-orange: all icons/chips/badges/covers same accent → flat, nothing pops
- Tech stack chips & project tech badges = text-only
- Project covers = identical orange monograms
- Achievement/focus-area icons all same orange chip

## Changes
- [x] Install `devicon` (brand-colored tech logo font, same usage pattern as remixicon)
- [x] `src/data/tech-icon-map.ts` — map tech name → {icon class, brand color}; devicon `colored` for real logos, remixicon + brand hex fallback for concepts (REST, WebSocket, JWT, AWS services)
- [x] `src/components/tech-badge.tsx` — shared chip w/ icon, used by tech-stack + projects (DRY)
- [x] Per-group hue for skill group header icons (data: `color` field)
- [x] Per-card hue for achievements + about focus areas
- [x] Per-project `color` → tinted gradient covers + monograms (distinct per project)
- [x] globals.css: devicon import + dark-mode override for black glyphs (express/nextjs/kafka)
- [x] Verify devicon class names against installed devicon.min.css (no guessing)
- [x] Build + lint + re-screenshot both themes, compare

## Constraints
- Keep warm-orange brand for CTAs/headings/nav (color accents only on content surfaces — avoid rainbow soup)
- AA contrast maintained; icons aria-hidden

## Review outcome (code-reviewer: DONE)
- 70/70 icon classes verified vs installed packages; map covers all 66 tech names 1:1
- Applied: color-mix() instead of hex+alpha concat (5 sites) — format-safe
- Known trade-offs: devicon ships 1.4MB woff (no woff2) — perf follow-up if needed (subset font / inline SVGs); JS & Vite yellow glyphs slightly washed in light mode (decorative, acceptable)
- Still open (user input): fram^/Original Ventures date overlap, real social URLs
