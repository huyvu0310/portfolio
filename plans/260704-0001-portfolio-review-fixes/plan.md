# Portfolio Review Fixes — Plan

**Status:** Implemented — pending code review | **Branch:** temp1 | **Source:** live-site review 260703 + user validation answers

## User decisions (locked)
- Brand: "Vu Duong" everywhere (drop "Felius" in navbar)
- fram^ / Original Ventures roles were **concurrent** — keep both, label clearly
- Sharpen copy without inventing metrics
- Remove Certifications card; fold TOEIC 850 into Education
- Remove phone from public site; socials URLs confirmed correct
- Add live links: repeat.gg, acconto.ai

## Tasks

### Phase 1 — Bug fixes
- [x] navbar.tsx:54 — "Felius" → `profile.name`
- [x] experience-data.ts — add `note` field; label OV as concurrent role; render note in experience-timeline.tsx
- [x] hero.tsx — mobile top padding under fixed nav (`pt-24 lg:pt-16`, add `pb`)
- [x] projects.tsx ProjectCover + project-modal.tsx cover — `object-cover` → `object-contain` + padding; soften modal overlay (logo readability, both themes)
- [x] view-transition-theme.ts — catch `ready`/`finished` rejections (kills unhandledRejection)
- [x] profile-data.ts — remove TODO comment + `phone` field; contact.tsx drop phone link

### Phase 2 — Content
- [x] profile-data.ts — de-dupe tagline vs badge/title; rewrite about ¶1 (drop intern arc)
- [x] experience-data.ts — outcome-focused bullets (no invented numbers)
- [x] projects-data.ts — modal `details` additive (not blurb restatement); add `links` for Repeat.gg + Acconto
- [x] education.tsx + experience-data.ts — single Education card incl. TOEIC 850; drop Certifications card

### Phase 3 — UI/UX & SEO
- [x] tech-stack.tsx — remove TechOrbitCss (redundant 3rd tech display); delete component
- [x] profile-data.ts navLinks — add Highlights (achievements) entry
- [x] globals.css — strengthen `.glass` backdrop (hero stats over 3D); `@media print` force-reveal rule
- [x] layout.tsx — `metadataBase` (env fallback), twitter card, JSON-LD Person
- [x] NEW: src/app/opengraph-image.tsx, sitemap.ts, robots.ts

### Phase 4 — Verify
- [x] `npm run build` clean
- [x] Re-screenshot: mobile hero, project cards/modal light+dark, theme toggle console clean
- [x] code-reviewer pass on diff

## Out of scope
- THREE.Clock deprecation warning (comes from drei/fiber internals, not project code)
- Real metrics in bullets (user has none handy — copy stays qualitative)
