# Conventions

This document tracks the coding standards, styling conventions, and architectural rules enforced across the Atzengold codebase.

## Code Conventions
- **Language Standard:** TypeScript v5+ with strict type checks.
- **Component Anatomy:** React functional components utilizing ES6 arrow function declarations.
- **Hooks & State:** Hooks (`useState`, `useEffect`, `useMemo`) must remain local to parent pages/components unless absolute state leaks require context wrappers.
- **File Naming:**
  - Component files use PascalCase (e.g., `AgeGate.tsx`, `StoryAndBrew.tsx`).
  - Constants, helper scripts, and config files use camelCase or kebab-case (e.g., `translations.ts`, `vite.config.ts`).

## Styling & Theme Rules
- **Color Format:** Exclusively use the OKLCH color space (`oklch(L C H)`) for all color declarations. HEX, RGB, or HSL are prohibited to guarantee perceptual contrast and support wide-gamut (P3) displays.
- **Layout Structure:** Bento Grid grids, absolute offsets, and "Double-Bezel" border structures.
- **Icon Styling:** Icons imported from `lucide-react` should use a unified stroke thickness of `strokeWidth={1.2}` or `strokeWidth={1}` to maintain a premium editorial feel. Avoid default heavy strokes.
- **Custom Fonts Mappings:**
  - Headings: `UnifrakturMaguntia` (no uppercase transforms, standard letter-spacing).
  - Body: `Inter` (sans-serif).
  - Telemetry, specs, labels: `JetBrains Mono`.
- **Transitions:** Quick, snappy animations utilizing spring-based `cubic-bezier(0.16, 1, 0.3, 1)` equations. Fades should feel kinetic rather than floating.
