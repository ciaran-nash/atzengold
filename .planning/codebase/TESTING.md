# Testing

This document tracks testing methods, quality control pipelines, and manual verification procedures.

## Verification Pipelines
- **Type Checking:**
  - TypeScript validation via compiler: `tsc --noEmit`.
  - Configured as the lint validation step: `npm run lint`.
- **Build Checks:**
  - Production bundle compilation check: `npm run build` using the Vite compiler. This validates both CSS packaging (Tailwind v4) and ESM module optimization.

## Manual User Testing
- **Local Dev Server:**
  - Run the local environment using `npm run dev` (running on `http://localhost:3000/`).
- **Visual Regression:**
  - Leverage browser agents to take page renders and inspect elements for alignment and contrast.
- **Theme & Language Checks:**
  - Verify layout translations update immediately when toggling English/German.
  - Verify CSS custom properties recalculate text and element contrast after switching light/dark themes.
- **Pre-flight Age Verification:**
  - Clear LocalStorage in target browser, refresh page, and verify the `AgeGate` blocks content rendering until age is input as `16+`.
