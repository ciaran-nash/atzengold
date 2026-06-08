---
version: beta
name: Atzengold-Screen-Print-Overhaul
description: A complete graphic design overhaul derived from the physical bottle label. Screen-print / gig-poster / tattoo-flash aesthetic with loose collage layouts. Emerald Green, Barley Gold, Pavement Cream, Ink Black. Modern e-commerce optimized Plus Jakarta Sans display font, structural Space Grotesk body, JetBrains Mono for specs. Print-culture animations (flutter, ink-reveal, misregistration) replacing mechanical brutalist ones.

colors:
  # Primary Brand (Emerald/Forest Green — from label sunburst rays)
  primary: "oklch(0.45 0.12 150.0)"
  primary-deep: "oklch(0.25 0.06 150.0)"
  primary-press: "oklch(0.35 0.10 150.0)"
  primary-soft: "oklch(0.45 0.12 150.0 / 0.15)"
  fresh: "oklch(0.45 0.18 160)" # Brighter green for "fresh ink" hover states
  
  # Accents (Barley Gold — from label wheat wreath and text)
  accent: "oklch(0.75 0.15 85.0)"
  accent-hover: "oklch(0.80 0.16 85.0)"
  
  # Neutrals (Ink Black / Pavement Cream — from label paper and outlines)
  ink: "oklch(0.15 0.01 150.0)"
  ink-secondary: "oklch(0.35 0.02 150.0)"
  ink-mute: "oklch(0.55 0.02 150.0)"
  on-primary: "oklch(0.96 0.02 90.0)"
  on-accent: "oklch(0.15 0.01 150.0)"
  
  # Surfaces
  canvas: "oklch(0.96 0.02 90.0)"
  canvas-soft: "oklch(0.98 0.01 90.0)"
  brand-dark-900: "oklch(0.20 0.04 150.0)"
  
  # Utilities
  hairline: "oklch(0.15 0.01 150.0 / 0.08)"
  hairline-input: "oklch(0.45 0.12 150.0 / 0.25)"
  shadow-primary: "oklch(0.45 0.12 150.0 / 0.15)"

typography:
  # CRITICAL RULE: E-Commerce optimization dictates modern, highly legible sans-serif for display fonts. UnifrakturMaguntia was removed to increase conversions.
  display-xxl:
    fontFamily: "'Plus Jakarta Sans', sans-serif"
    fontSize: "clamp(2.5rem, 5vw + 1rem, 4.5rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  display-xl:
    fontFamily: "'Plus Jakarta Sans', sans-serif"
    fontSize: "clamp(2rem, 4vw + 0.8rem, 3.5rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  display-lg:
    fontFamily: "'Plus Jakarta Sans', sans-serif"
    fontSize: "clamp(1.75rem, 3vw + 0.5rem, 2.5rem)"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  display-md:
    fontFamily: "'Plus Jakarta Sans', sans-serif"
    fontSize: "clamp(1.5rem, 2vw + 0.5rem, 2rem)"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  heading-lg:
    fontFamily: "'Plus Jakarta Sans', sans-serif"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  heading-md:
    fontFamily: "'Space Grotesk', sans-serif"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "-0.5px"
    textTransform: "none"
  heading-sm:
    fontFamily: "'Space Grotesk', sans-serif"
    fontSize: 16px
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: "0.5px"
    textTransform: "none"
  body-lg:
    fontFamily: "'Space Grotesk', sans-serif"
    fontSize: 18px
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: "0"
  body-md:
    fontFamily: "'Space Grotesk', sans-serif"
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: "0"
  body-tabular:
    fontFamily: "'JetBrains Mono', monospace"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "-0.42px"
    fontFeature: tnum
  button-md:
    fontFamily: "'Space Grotesk', sans-serif"
    fontSize: 16px
    fontWeight: 700
    lineHeight: 1.0
    letterSpacing: "0.5px"
    textTransform: "uppercase"
  caption:
    fontFamily: "'JetBrains Mono', monospace"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "-0.39px"
  handwritten:
    fontFamily: "'Nerko One', cursive"
    description: "Marker font used sparingly for signatures and raw brand marks (e.g. 'Atzengold', 'Franken x Berlin')."

rounded:
  xs: 4px
  sm: 6px
  md: 8px
  lg: 12px
  xl: 16px
  pill: 999px
  full: 9999px

spacing:
  xxs: 2px
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  xxl: 32px
  huge: 64px
  massive: 128px

shadows:
  sm: "0 1px 3px oklch(0.15 0.01 150 / 0.08)"
  md: "0 4px 12px oklch(0.15 0.01 150 / 0.10)"
  lg: "0 8px 24px oklch(0.15 0.01 150 / 0.12)"
  xl: "0 12px 40px oklch(0.15 0.01 150 / 0.15)"
  2xl: "0 20px 60px oklch(0.15 0.01 150 / 0.20)"

components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    typography: "{typography.button-md}"
    rounded: "{rounded.md}"
    padding: 12px 24px
    shadow: "{shadows.md}"
    hoverShadow: "{shadows.lg}"
    transition: "all 0.2s ease"
  card-feature:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    shadow: "{shadows.lg}"
    padding: 32px
    rounded: "{rounded.lg}"
  modal:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    shadow: "{shadows.2xl}"
    rounded: "{rounded.xl}"
    backdropBlur: "12px"

---

## Overview

Atzengold's design language is derived directly from the physical bottle label. The tattooed brewer in lederhosen holding a Masskrug, the wheat wreath border, the green sunburst rays, the ribbon banners, the clover mark — these are the visual vocabulary of the brand.

The digital expression translates this into a screen-print / gig-poster / tattoo-flash aesthetic. Think wheat-paste posters on Bamberg alley walls. Skate deck graphics. Gig flyers pinned to pub notice boards. Loose, layered, textured, alive.

**Key Characteristics:**
- **The Label Palette:** Emerald Green, Barley Gold, Pavement Cream, and Ink Black. Directly sampled from the physical label.
- **Screen-Print Textures:** Paper grain overlays, halftone dots on images, worn edges. Surfaces should feel printed, not CSS-generated.
- **Loose Collage:** Overlapping layers, random rotations, sticker-bomb energy. Not grid-locked.
- **Label Ornaments:** Wheat stalk dividers, clover marks, sunburst rays, ribbon banners — all derived from the label.
- **Print-Culture Motion:** Flutter, ink-reveal, misregistration effects. Not mechanical stamp/snap.

## Colors

- **Emerald Green** (`{colors.primary}`): From the label's sunburst rays and clover. Used for tinted backgrounds and energetic accents.
- **Deep Forest** (`{colors.primary-deep}`): Dark mode base. Rich, dark green matching the label background.
- **Fresh Ink** (`{colors.fresh}`): Slightly brighter, more saturated green for hover states and active indicators. Mimics a fresh screen-print layer vs the faded base.
- **Barley Gold** (`{colors.accent}`): From the label's wheat wreath and text. Primary CTA and highlight color.
- **Pavement Cream** (`{colors.canvas}`): Light mode base. Matches the label paper.
- **Ink Black** (`{colors.ink}`): From the label outlines. Used for text and meaningful dividers only (NOT for heavy borders on every container).

## Typography

- **Display & Headings:** `Plus Jakarta Sans`. Replaced the historical Blackletter font to prioritize modern e-commerce conversion, legibility, and a premium, clean modern feel.
- **Body & Subheads:** `Space Grotesk`. Matches the blocky "HELL" stencil on the label. Uppercase is SELECTIVE (CTAs, spec labels), not forced on all headings.
- **Technical/Specs:** `JetBrains Mono`. For ABV, coordinates, raw data.
- **Handwritten / Marker:** `Nerko One`. Used sparingly for handwritten signatures, specific taglines (`Franken x Berlin`), and bold brand marks to create a street-level, raw, hand-painted texture. Script fonts must never be all-caps or tracked wide.

## Surfaces & Containers

- **No heavy borders.** Containers breathe with whitespace and shadow, not `border-2 border-ink` on everything.
- **Diffuse shadows** (see `shadows` section) instead of solid offset `4px 4px 0px` shadows.
- **Paper grain overlay** at 3-5% opacity on backgrounds for texture.
- **Paint-stripe accents:** Left-side thick border (`border-l-4 border-accent`) for emphasis, not full border boxes.
- **Collage overlaps:** Slight random rotations (-2deg to 2deg), overlapping edges, pinboard energy.

## Interactive Elements & Beer Finder

- **Map Integration:** Upgraded from an abstract 3D map to an interactive **MapLibre 3D** map, anchored geographically on Heizhaus Nürnberg.
- **UI Branding:** Replaced brutalist black interactive elements with the brand's primary OKLCH palette (Emerald Green `bg-primary`, Gold, Cream) to strengthen visual identity.
- **Contextual Filtering:** Implemented robust filtering (Jetzt geöffnet, Speisen, Hundefreundlich) with matching badge indicators on venue cards and map tooltips, using intuitive `lucide-react` icons (Clock, Utensils, PawPrint) for immediate visual recognition.

## Ornamental Elements (From Label)

- **Wheat Stalk Dividers:** Horizontal SVG wheat/barley motif replacing flat `border-t` lines.
- **Clover Marks:** Small four-leaf clover SVG as bullet points, section markers, loading state.
- **Sunburst Rays:** Radial conic gradient behind key sections (hero, CTA). From the green rays behind the brewer.
- **Ribbon Banners:** Clip-path shapes for eyebrow labels and key CTAs. From the logotype banner.
- **Halftone Dots:** Screen-print artifact overlay on photographic images.

## Motion & Transitions

- **Flutter:** Slight rotation wobble like a poster flapping in wind.
- **Ink Reveal:** Content fades in with blur, like ink soaking into paper. Spring physics.
- **Misregistration:** On hover, a brief CMYK-style color shift (screen-print artifact).
- **Scroll Reveals:** Motion `whileInView` with spring stagger. Elements enter once.
- **Mobile:** All perpetual animations disabled. Scroll reveals fire `once: true`.
- **Reduced Motion:** All animations gated behind `prefers-reduced-motion`.
