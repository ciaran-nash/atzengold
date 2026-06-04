# Codebase Structure

This document details the file tree structure and locations of resources within the Atzengold project.

## Directory Layout

```
atzengold-web-main/
├── .agent/ / .gsd/              # GSD configuration & developer skills
├── .planning/                  # Project roadmap & codebase maps
│   └── codebase/               # [Target] Codebase map documents
├── image-references/           # Local visual assets (P3 Wide Gamut)
│   └── brand/
│       ├── logo/               # Vector SVG / GIF logos
│       └── images/             # 35mm street/lifestyle visual guidelines
├── src/                        # React source code root
│   ├── main.tsx                # Mount entry point
│   ├── App.tsx                 # Main layout and page router
│   ├── index.css               # Stylesheets, scrollbars, and keyframes
│   ├── types.ts                # Shared TypeScript type definitions
│   ├── components/             # Reusable UI component modules
│   │   ├── AgeGate.tsx         # Blocking age-verification gate
│   │   ├── CookieBanner.tsx    # Cookie consent settings drawer
│   │   ├── StoryAndBrew.tsx    # Ingredients dial, story timelines
│   │   ├── ThreeDMap.tsx       # Berlin Späti finder isometric grid
│   │   ├── MerchShop.tsx       # Shop grid and cart simulator
│   │   ├── B2BPortal.tsx       # Wholesale order calculator form
│   │   ├── InstagramFeed.tsx   # Mock 35mm street photo gallery
│   │   ├── BrandHub.tsx        # Visual style guide modal
│   │   ├── Impressum.tsx       # Legal imprint document drawer
│   │   ├── Datenschutz.tsx     # Privacy statement document drawer
│   │   ├── GoldBarsSVG.tsx     # Custom styled inline SVG vectors
│   │   ├── NewsletterSignup.tsx# Footer contact form component
│   │   └── NotificationToast.tsx# Floating success alert popup
│   └── constants/
│       └── translations.ts     # Bilingual dictionary (DE/EN)
├── package.json                # Project script registry and dependencies
├── tsconfig.json               # TS compile properties
└── vite.config.ts              # Vite server & bundler configuration
```

## Critical Files
- **`src/App.tsx`:** Coordinates state overrides, page sections orchestration, and modal injection.
- **`src/index.css`:** Tailors Tailwind theme tokens and dark/light system variables.
- **`src/constants/translations.ts`:** Text source maps for dual-language options.
