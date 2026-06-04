# Tech Stack

This document details the technologies, frameworks, runtimes, and libraries underpinning the Atzengold Kellerbier web application.

## Core Runtime & Bundling
- **Runtime Environment:** Node.js (v18+)
- **Bundler & Build Tool:** Vite v6.2.3 (ESM mode enabled via `"type": "module"` in `package.json`)
- **Language Compiler:** TypeScript v5.8.2 (configured for strict type-checking and modern React JSX output)

## Frontend Framework
- **Core Library:** React v19.0.1 (Single-Page Application architecture)
- **Document Object Model (DOM):** React DOM v19.0.1

## Styling & Layout
- **CSS Utility Engine:** Tailwind CSS v4.1.14 (integrated via `@tailwindcss/vite` plugin for build-time optimization)
- **Theme Variables:** Declared inside Tailwind `@theme` in `src/index.css`
- **Typography Fonts:**
  - `UnifrakturMaguntia` (Bavarian Blackletter script for displays and headings)
  - `Inter` (Neo-grotesque sans-serif for UI layout and body copy)
  - `JetBrains Mono` (Monospaced font for telemetry, coordinates, and specs)
- **Custom CSS overrides:** High-contrast light mode, scrollbars, and keyframe animations declared in `src/index.css`

## Animation & Motion
- **Animation Engine:** Motion v12.23.24 (optimized for smooth hardware-accelerated animations and spring dynamics)
- **CSS Animations:** CSS transitions and keyframe rules for entry reveals

## Asset Resources & Icons
- **Icon Library:** Lucide React v0.546.0 (customizable vector SVG icons)
- **Local Assets:** 35mm flash-photography files in `image-references/` for branding and lifestyle representation

## Developer Tooling
- **Linting & Type Check:** TypeScript Compiler (`tsc --noEmit` bound to `npm run lint`)
- **Environment Variables:** `dotenv` v17.2.3
