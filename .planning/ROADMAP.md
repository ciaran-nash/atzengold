# Roadmap: M2 Anti-Slop Visual Overhaul

## Phase 1: Foundation - Design Tokens & Texture System

**Status:** COMPLETE
**Scope:** Update `design.md`, rewrite `index.css` with new surface classes, texture overlays, animation keyframes, and kill all brutalist utility patterns.
**Files:** `design.md`, `src/index.css`
**UAT:**

- [ ] design.md reflects screen-print/gig-poster aesthetic
- [ ] All brutalist keyframes removed (stamp, glitch, snap)
- [ ] New keyframes added (flutter, ink-reveal, misregistration)
- [ ] Texture classes added (texture-print, bg-sunburst, stripe-accent, ribbon, edge-worn)
- [ ] Paper grain noise overlay updated
- [ ] Fluid typography clamp() values in place
- [ ] Shadow replacement strategy documented in CSS comments

## Phase 2: Ornamental SVG Components

**Status:** COMPLETE
**Scope:** Create reusable SVG components for wheat dividers, clover marks, and sunburst backgrounds. These are shared across all sections.
**Files:** New files in `src/components/ornaments/`
**UAT:**

- [ ] WheatDivider SVG component renders correctly
- [ ] CloverMark SVG component at multiple sizes
- [ ] SunburstBg component with configurable opacity
- [ ] All components work in both light and dark mode

## Phase 3: Image Generation

**Status:** COMPLETE
**Scope:** Generate hero background, story section images, and texture assets using generate_image. Copy to public directory.
**Files:** `public/` directory
**UAT:**

- [ ] Hero background image generated (gritty urban / wheat-paste poster aesthetic)
- [ ] Story section image generated (brewery / barley close-up)
- [ ] At least one texture asset generated (concrete/paper grain)
- [ ] All images optimized and in public directory

## Phase 4: Hero & Navigation (App.tsx)

**Status:** COMPLETE
**Scope:** Restyle the hero section and navigation bar. Asymmetric split hero with brewer character, sunburst background, ribbon CTA. Sticky nav with backdrop-blur.
**Files:** `src/App.tsx`
**UAT:**

- [ ] Hero uses asymmetric split layout
- [ ] Sunburst rays visible behind hero content
- [ ] Logo/brewer character prominent in hero
- [ ] Nav is sticky with backdrop-blur, no borders
- [ ] Zero brutalist shadow patterns in hero/nav
- [ ] Mobile responsive

## Phase 5: Story & Brew Section (StoryAndBrew.tsx)

**Status:** COMPLETE
**Scope:** Redesign narrative timeline. Replace straight lines with jagged/drawn timeline. Add wheat ornaments. Use paper texture backgrounds.
**Files:** `src/components/StoryAndBrew.tsx`
**UAT:**

- [ ] Cards use diffuse shadows + paper texture (no offset shadows)
- [ ] At least 2 cards have slight rotation for collage feel
- [ ] Wheat divider used as section separator
- [ ] Brewing specs use stripe-accent class
- [ ] Both light and dark mode look complete

## Phase 6: Map Finder (ThreeDMap)

**Status:** COMPLETE
**Scope:** Soften the map finder. Remove grid-line background, replace control panel and venue card borders with subtle rings and diffuse shadows.
**Files:** `src/components/ThreeDMap.tsx`
**UAT:**

- [ ] Grid-line animated background removed
- [ ] Control panel uses shadow-xl rounded-lg
- [ ] Venue cards use ring-1 + hover:ring-accent
- [ ] Zero brutalist shadow patterns

## Phase 7: MerchShop & Cart

**Status:** COMPLETE
**Scope:** Restyle product cards, cart drawer, and checkout modal. Rounded cards with hover lift, ribbon banners for tags, backdrop-blur cart overlay.
**Files:** `src/components/MerchShop.tsx`
**UAT:**

- [ ] Product cards use rounded-lg shadow-lg hover lift
- [ ] "NEW" tags use ribbon banner shape
- [ ] Cart drawer uses shadow-2xl backdrop-blur
- [ ] Zero brutalist shadow patterns

## Phase 8: B2B Portal & Newsletter

**Status:** COMPLETE
**Scope:** Restyle B2B portal (stripe-accent steps, rounded form) and newsletter signup (full-bleed textured section).
**Files:** `src/components/B2BPortal.tsx`, `src/components/NewsletterSignup.tsx`
**UAT:**

- [ ] Process steps use stripe-accent left border
- [ ] Form container uses rounded-xl shadow-xl
- [ ] Newsletter section has sunburst or texture background
- [ ] Zero brutalist shadow patterns

## Phase 9: Instagram Feed & Social

**Status:** TODO
**Scope:** Restyle Instagram feed as masonry/collage with random rotations and halftone dot overlay on images.
**Files:** `src/components/InstagramFeed.tsx`
**UAT:**

- [ ] Collage layout with overlapping/rotated images
- [ ] Halftone or film-grain overlay on at least some images
- [ ] Zero brutalist shadow patterns

## Phase 10: Modals & Overlays (AgeGate, CookieBanner, BrandHub)

**Status:** TODO
**Scope:** Soften all modal/overlay components. Rounded cards, backdrop-blur, diffuse shadows.
**Files:** `src/components/AgeGate.tsx`, `src/components/CookieBanner.tsx`, `src/components/BrandHub.tsx`, `src/components/NotificationToast.tsx`
**UAT:**

- [ ] AgeGate uses rounded-2xl shadow-2xl
- [ ] CookieBanner uses rounded-2xl backdrop-blur
- [ ] BrandHub overlay softened
- [ ] NotificationToast softened
- [ ] Zero brutalist shadow patterns in any modal

## Phase 11: Legal Pages & Footer (App.tsx bottom)

**Status:** TODO
**Scope:** Clean up Impressum, Datenschutz, and the footer section. Prose-friendly layout, wheat dividers, remove redundant borders.
**Files:** `src/components/Impressum.tsx`, `src/components/Datenschutz.tsx`, `src/App.tsx` (footer section)
**UAT:**

- [ ] Legal pages use max-w-[65ch] prose layout
- [ ] All redundant borders and offset shadows removed
- [ ] Footer uses wheat-stalk divider
- [ ] Clean, readable typography

## Phase 12: Final Audit & Polish

**Status:** TODO
**Scope:** Run design-taste-frontend pre-flight checklist. Verify both modes. Run build. Fix any remaining brutalist artifacts.
**Files:** All files
**UAT:**

- [ ] `grep -r "shadow-\[.*0px.*var(--color-ink)" src/` returns 0 results
- [ ] `grep -r "border-4 border-ink" src/` returns 0 results  
- [ ] `npx tsc --noEmit` passes
- [ ] `npm run build` succeeds
- [ ] Both light and dark mode screenshot audit passed
- [ ] Pre-flight checklist (design-taste-frontend Section 14) passed
- [ ] Mobile viewport verified

## Backlog

### Phase 999.1: SVG art for the gauges (lemon, hops, yeast) (BACKLOG)

**Goal:** Integrate custom, branded SVG artwork for the Yeast, Hops, and Lemon/Citrus indicators inside the flavor gauges card.
**Requirements:** TBD
**Plans:** 0 plans

Plans:

- [ ] TBD (promote with /gsd-review-backlog when ready)

### Phase 999.2: Poster background improvements (BACKLOG)

**Goal:** Improve poster and background visual styling, texture details, and depth overlays.
**Requirements:** TBD
**Plans:** 0 plans

Plans:

- [ ] TBD (promote with /gsd-review-backlog when ready)

### Phase 13: getting the site online for free with email delivery, cms, messaging etc.

**Goal:** [To be planned]
**Requirements**: TBD
**Depends on:** Phase 12
**Plans:** 2/2 plans complete

Plans:

- [x] TBD (run /gsd-plan-phase 13 to break down) (completed 2026-06-06)
