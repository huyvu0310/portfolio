# Portfolio CV Enrichment Plan

**Status:** ✅ Complete (260612) | **Mode:** auto (autonomous session)

## Context
Existing Next.js 16 + Tailwind v4 + Framer Motion portfolio (built last session) has hero/about/skills/projects/experience/education/contact. User supplied full CV + detailed profile doc with much richer content. Images = placeholders for now.

## Gaps vs new content
1. Skills: only 3 thin groups — missing AWS services, DevOps/CI-CD, architecture & engineering practices taxonomy
2. Projects: 6 of 10 — missing AWS Marketplace SaaS, FDB Healthcare, Gaming & Lobby Platform, Riot Games API
3. About: one-line summary — missing full About Me prose + photo placeholder
4. No "Notable Technical Achievements" section (AWS architecture, CI/CD automation, platform engineering, legacy modernization)
5. Hero headline awkward ("Name / Backend."), tagline doesn't use suggested headline
6. Section numbering hardcoded in contact; metadata thin

## Phases
- [x] Phase 1: Split + enrich data layer (`src/data/`: profile, skills, projects, experience modules; `portfolio-data.ts` becomes barrel re-export — keeps imports stable, respects 200-line rule)
- [x] Phase 2: Hero polish (headline, role badge, Download CV button; CV copied to /public)
- [x] Phase 3: About — full prose + photo placeholder block
- [x] Phase 4: Tech stack — 6 grouped cards w/ icons
- [x] Phase 5: Projects — featured grid + compact "more projects" row; optional image field w/ monogram fallback
- [x] Phase 6: New Achievements section (04) + renumber sections + bg alternation
- [x] Phase 7: Metadata/SEO polish (keywords, headline in description)
- [x] Phase 8: Build ✓ lint ✓ code review (DONE_WITH_CONCERNS — review fixes applied: aria-hidden sweep, aria-expanded on menu, WCAG AA contrast for light --muted/--accent, next/image sizes, footer year, dead-field cleanup, lint-clean theme-toggle via useSyncExternalStore)

## Open items (need user input)
- fram^ (Jan 2025 – Present) overlaps Original Ventures (Aug 2025 – Mar 2026) — both straight from CV; confirm/correct
- GitHub/LinkedIn URLs in `src/data/profile-data.ts` are guesses (TODO marker kept)
- Real portrait + project images pending (placeholders wired, `image?` field ready)

## Decisions
- Years of experience: **6+** (CV says 6+, dates 2020–2026 confirm; user's older prose said 4+ — flag to user)
- Image placeholders: dashed-border blocks + gradient monogram covers, `image?` field ready for real assets
- Achievements not added to navbar (keeps nav clean); numbered 04

## Success criteria
`npm run build` passes, lint clean, all CV content represented, responsive, dark/light intact
