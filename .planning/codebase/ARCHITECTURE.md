# Architecture

This document maps the architectural patterns, state flow, and design systems governing the Atzengold application.

## Layout & Page Flow Pattern
The app is constructed as a high-fidelity **Single-Page Application (SPA)** dashboard. Rather than traditional page routing, it handles user progression via:
- **Interactive Full-Screen Overlays:** Privacy Policy (`Datenschutz`), Imprint (`Impressum`), and the Brand Visual Hub (`BrandHub`) render as modal drawers over the main view.
- **Section Anchorage:** Internal anchor links (`#map-finder`, `#story-narrative`) navigate to sections via smooth scroll physics.
- **Pre-flight Gates:** An initial blocking `AgeGate` restricts interface access until user age confirms `16+` (German legal limit for beer).

## State Management Flow
Data flows downward from the root component through standard React props:
```
           [ App.tsx ] (Manages Locale, Theme, Overlays, Age Gate)
                │
  ┌─────────────┼───────────────┬──────────────┐
  ▼             ▼               ▼              ▼
[AgeGate]  [CookieBanner]  [ThreeDMap]  [BrandHub] ... (subcomponents)
```
- **Language State:** React state keying `de` or `en` mapping strings from `src/constants/translations.ts`.
- **Theme State:** HTML attribute mapping (`html.light` or default dark `bg-zinc-950`).
- **Cart State:** Local React state tracking item quantity and triggers notification toasts.

## Color and Theme Engine
- **Dark Mode (Default):** Styled with high-contrast Midnight Zinc (`#09090b` or `oklch(0.141 0.004 285.8)`), letting gold and amber highlights glow.
- **Light Mode:** Triggered by injecting `.light` class on the `<html>` node. Custom styling rules override backgrounds to Pavement Cream (`#FAF8F2` or `oklch(0.979 0.008 91.5)`) and text colors to Dark Stone (`#1c1917` or `oklch(0.216 0.006 56)`).
- **OKLCH Color Space:** Mandated for all style definitions to ensure perceptual contrast uniformity and P3 gamut representation.
