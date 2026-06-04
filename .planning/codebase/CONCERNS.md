# Technical Concerns & Debt

This document registers known concerns, legacy styles, and design friction points requiring code modifications.

## Style Space Conflicts
- **Legacy Inline HEX Codes:** Inside key pages (like `App.tsx`) and components (like `CookieBanner.tsx` and `AgeGate.tsx`), inline utility HEX classes are hardcoded (e.g. `bg-[#FAF8F2]`, `border-[#921a22]`). These should be refactored to standard Tailwind theme variables (`bg-canvas`, `border-primary`) to respect OKLCH-only guidelines.
- **Static SVG Fills:** Vectors like `GoldBarsSVG.tsx` have hardcoded colors (`fill="#d2942e"`, `fill="#392f1f"`). These static fills should be refactored to Tailwind utility properties so they respond dynamically to lighting themes.

## User Interface & Aesthetic Debt
- **Sticky Header Spacing:** The current sticky header is attached flatly to the viewport edge. Refactoring it to a floating glass-pill shape offset from the viewport borders will improve aesthetic polish.
- **Icon Weights:** Several components load standard Lucide icons with default outline weights (stroke width 2+). This clashes with premium branding; all icon instances must be refactored to a light `strokeWidth={1.2}` or `strokeWidth={1}` outline parameter.
- **Missing Film-Grain Overlay:** The retro-Berlin aesthetic requires a subtle film-grain texture. A GPU-accelerated grain shader utility should be added to the base HTML structure.

## Quality Pipelines
- **Test Infrastructure:** There are no automated testing pipelines (like Cypress, Vitest, or Playwright) configured in `package.json`. Verification is fully dependent on manual browser validation.
