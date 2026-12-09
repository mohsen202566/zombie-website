# ZOMBIE ($Z) — Public Website v1

A React + Vite public website prototype with a real Three.js / React Three Fiber scene, a skippable four-part intro, a 3D hero environment, and responsive content sections.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Deploy

This is a static Vite site and can be deployed to Cloudflare Pages.
- Build command: `npm run build`
- Build output directory: `dist`

## Current implementation notes

- 3D objects are procedural Three.js geometry, not rendered screenshots. The Z emblem, zombie figures, candlestick scene, bull/bear scene, whale scene, forest and lighting are actual 3D scene objects.
- Intro is skippable. Sound is shown as a UI toggle but no audio asset is connected yet.
- Market data, contract address, buy destinations and social links are intentionally not fabricated. Replace placeholders only after official data is supplied.
- The current procedural models are a first implementation. Custom Blender GLB models and polished character rigs can replace them later without changing the page structure.
- Admin panel, API, database and analytics backend are not included in this public-site-first delivery.
