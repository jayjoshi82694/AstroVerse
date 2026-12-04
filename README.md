# AstroVerse

An immersive astronomy experience built with React, Vite, Tailwind CSS, React Three Fiber, Drei, Framer Motion, and React Router.

## Features

- Procedurally textured 3D Earth hero and interactive eight-planet Solar System
- Continuous frame-rate-independent planet rotation and orbit controls
- Planet explorer with scientific comparisons
- Dedicated scientific pages for all eight planets with NASA Image Library galleries
- Current-date heliocentric configurations calculated from simplified J2000 orbital elements
- Correctly attached Moon, inclined orbit paths, Saturn ring axis, labels, and asteroid belt
- Space Academy with ten learning modules, quizzes, glossary, simple-language mode, and local progress
- Side-by-side 3D comparison with calculated diameter ratios and shared source data
- Exoplanet browser with maintained local fallback data
- Cosmic photography gallery with local favorites and lightbox
- Interactive mission timeline, astronomy quiz, and Cosmo AI demo assistant
- Responsive layout, reduced-motion support, and educational scale disclaimers

## Local development

```bash
pnpm install
pnpm dev
```

Create a production build with:

```bash
pnpm build
```

## Optional service configuration

The current experience is intentionally demonstrable without credentials. The exoplanet catalog and Cosmo AI use clearly labeled local demo data. To add live NASA or AI services, route requests through a server endpoint and store provider keys only in server-side environment variables. Never place private API keys in variables prefixed with `VITE_`, because Vite exposes those values to browser code.

Planet galleries use NASA's public Image and Video Library search endpoint, which does not require an API key. If the service or network is unavailable, the UI falls back to the planet's primary agency image and a clear offline message.

Suggested server-only variables:

```text
NASA_API_KEY=
OPENAI_API_KEY=
MONGODB_URI=
```

## Scientific note

Planet statistics use commonly published reference values. Planet sizes are visually differentiated, but Solar System distances, sizes, orbit speeds, and generated surface materials are simplified for an educational visualization.

The date-aware Solar System is a local educational calculation based on simplified J2000 mean orbital elements. It is not NASA telemetry and does not replace precision JPL Horizons ephemerides.
