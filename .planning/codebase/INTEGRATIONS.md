# Integrations

This document outlines the integrations, APIs, storage mechanics, and external resources utilized by the Atzengold application.

## Client-Side Browser APIs
- **LocalStorage:**
  - `age-gate-passed`: Persists boolean verification state of the user's age check.
  - `cookie-consent`: Stores granular consent values (essential, functional, marketing) from the cookie banner.
  - `theme`: Manages user layout theme preference (`light` or `dark`).
- **Geolocation:** Coordinates are simulated statically rather than fetching dynamic browser GPS coordinates to preserve user privacy and maintain editorial framing.

## External Web Resources
- **Fonts CDN:**
  - Google Fonts CDN (`https://fonts.googleapis.com/css2?family=UnifrakturMaguntia&family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;700&display=swap`) loaded directly via CSS `@import`.

## Mock Services & Generators
To keep the application responsive, fully offline-capable, and independent of external latency, several core integrations are simulated locally:
- **Berlin Späti Finder Map:** Interactive coordinate-based canvas mapping specific spots (Kottbusser Tor, Hermannplatz, Warschauer Str.) without dragging heavy Google Maps/Mapbox API scripts.
- **B2B Contact Form & Ordering Simulator:** Order placement form validated client-side with mock server feedback animations.
- **Instagram Feed API:** Feeds mock 35mm photos, captions, and like counts from local array resources.
- **Merch Shop Shopping Cart:** Emulates items additions, count indicators, and checkout states in active React memory.
