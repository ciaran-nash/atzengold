# Requirements: M2 Anti-Slop Visual Overhaul

## Goal
Transform the Atzengold website from corporate brutalist (hard borders, solid offset shadows, zero radius) to a screen-print / gig-poster / tattoo-flash aesthetic derived directly from the physical bottle label.

## Design Decisions (Locked In)
- **Aesthetic:** Mix of screen-print + wheat-paste + skate, screen-print dominant
- **Brewer character:** Featured large in hero, recurring motif throughout
- **Container style:** Loose collage (overlapping layers, random rotations, sticker-bomb energy)
- **Theme:** Both dark and light equally weighted, toggle
- **Ornamental elements:** All six: sunburst rays, wheat dividers, clover marks, ribbon banners, paper grain, halftone dots
- **Typography:** UnifrakturMaguntia (display), Space Grotesk (body), JetBrains Mono (specs) - all stay
- **Palette:** Cream + barley gold + emerald green + ink black (matches label exactly)
- **Motion:** Print-culture animations (flutter, ink-reveal, misregistration) replacing mechanical ones (stamp, glitch, snap)

## Scope
- Visual only. No functionality changes.
- All 14 component files + index.css + design.md
- Generate images for hero and key sections
- Both light and dark mode must look complete

## Anti-Requirements (Do NOT)
- Do not change routing, state management, or data structures
- Do not change copy/translations
- Do not change the component API (props)
- Do not remove any sections or features
- Do not break TypeScript compilation
- Do not break existing functionality

## Acceptance Criteria
- Zero instances of `shadow-[Npx_Npx_0px_var(--color-ink)]` in codebase
- Zero instances of `border-4 border-ink` as a container pattern
- Paper/grain texture visible on backgrounds
- At least 2 generated images used (hero + one other)
- Sunburst, wheat dividers, and clover marks visible
- Eyebrow count <= ceil(sectionCount / 3)
- `npx tsc --noEmit` passes
- `npm run build` succeeds
- Both light and dark mode visually complete
