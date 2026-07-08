---
title: Night Ops full-site redesign
date: 2026-07-07
status: completed
blockedBy: []
blocks: []
---

# Night Ops Redesign

User rejected the previous "elevation" pass (reverted). New direction chosen from 3 visual mockups (artifact 7e0ae312): **A — Night Ops**: dark-first ops-room aesthetic, blue-black ground, telemetry cyan/amber accents, animated architecture-schematic hero replacing the 3D polyhedron, experience as "service history".

## Approved design (from mockup)

- Palette dark (primary): bg `#0B1017`, text `#E8EEF6`, muted `#8FA3BD`, card `#0E1520`, border `#1B2432`, accent cyan `#53C7F0`, amber `#F5A524`, ok-green `#3AD98A`. Light "day shift" counterpart: bg `#F2F5F9`, ink `#101D30`, accent `#0B7CA8`, amber `#B45309`. Dark is default (`defaultTheme="dark"`, system off).
- Type: **Archivo** (display + body), **JetBrains Mono** for telemetry labels/data only.
- Hero: status strip (`● ALL SYSTEMS NOMINAL · UPTIME 6+ YRS · REGION · TEAM LED 16`), name + subhead "I keep large systems fast, cheap, and boring.", CTAs mono lowercase (solid cyan primary), right column = CSS-animated architecture diagram (packets travel wires; reduced-motion static).
- Experience: service-history rows — amber mono period + cyan mono stack in left column, company/role/bullets right. Re-add `tech?: string[]` to experience data. No scroll rail.
- All sections/nav/footer restyled to tokens; project covers stay light islands so dark logos remain visible.
- Remove three.js stack: delete hero-3d/hero-scene/particle-network + use-webgl/use-can-render-3d hooks, uninstall three/@react-three/*.
- Update opengraph-image.tsx to Night Ops palette.
- Preserve: reduced motion, focus trap, contrast ≥4.5:1, print, theme ripple, marquee, SEO.

## Files

globals.css, layout.tsx, NEW hero-architecture-diagram.tsx, hero.tsx, experience-timeline.tsx, experience-data.ts, section-heading.tsx, navbar.tsx, footer.tsx, tech-badge.tsx, scroll-progress.tsx, sections/* (about, tech-stack, projects, achievements, education, contact), project-modal.tsx, opengraph-image.tsx; DELETE three/*, particle-network.tsx, use-webgl-supported.ts, use-can-render-3d.ts.

## Verify

lint + build; agent-browser screenshots dark+light × desktop+mobile, all sections; reduced-motion; modal focus trap; print.

## Implementation notes (2026-07-07)

- All items implemented. lint ✅ build ✅. Screenshots verified: dark hero (status strip + animated schematic + cyan CTAs), service-history experience, projects (light cover islands keep dark logos visible), light "day shift" theme, mobile hero.
- three.js/@react-three/drei/fiber removed from package.json; 3D components + webgl hooks deleted (bundle win).
- Hero diagram hidden below `sm` (mobile shows identity + CTAs only).
- Review: code-reviewer agent stalled at its final sweep; sweep completed manually — no dangling refs to deleted 3D files, no old warm-palette hexes, three deps removed, unused `.glass` utility dropped, pulse dot gated with motion-reduce. Contrast verified both themes (all tokens ≥4.5:1 on their surfaces).
- Also superseded plan 260706-2312 (reverted by user).
