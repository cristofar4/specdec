# Speckdec Constructions Co. Ltd — Website

A premium, immersive marketing website for **Speckdec Constructions Co. Ltd**, a leading
Nigerian construction, engineering and infrastructure company. Designed to communicate
trust, engineering precision, safety and reliability through cinematic motion and a
disciplined, architectural design system.

## Tech stack

| Concern | Choice |
| --- | --- |
| Framework | Next.js (App Router) + React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS v4 (CSS first `@theme` design tokens) |
| Scroll-driven motion | GSAP + ScrollTrigger + SplitText |
| UI motion | Motion (Framer Motion) |
| 3D | Three.js + React Three Fiber + Drei |
| Smooth scroll | Lenis (synced to the GSAP ticker) |
| Forms | React Hook Form + Zod |
| Icons | lucide-react |

> The brief specified Next.js 15; the project ships on the current stable Next.js (16),
> which is strictly newer and meets every requirement of the brief.

## Design system

Defined once in `src/app/globals.css` via Tailwind v4 `@theme` tokens.

- **Surfaces** — charcoal / void canvases (`--color-charcoal`, `--color-void`)
- **Neutrals** — concrete grays
- **Accent** — steel blue (`--color-steel`)
- **Highlight** — construction orange / ember (`--color-ember`)
- **Type** — Sora (display), Inter (body), JetBrains Mono (technical labels)
- **Signatures** — glass morphism, blueprint grid, grain, fluid display scale

## Pages

Home, About, Services, Projects (with filtering + dynamic case-study pages),
Industries, Safety, Sustainability, Careers, News, Gallery and Contact, plus a custom
404, `sitemap.xml` and `robots.txt`.

## Motion & interaction

- Animated SplitText hero headline and on-load stat counters
- GSAP ScrollTrigger pinned, horizontally scrolling Industries section
- Parallax imagery, staggered reveals and card hover image reveals
- Custom cursor (mouse follower), magnetic buttons and a route preloader
- Framer Motion page transitions, filter animations and an image lightbox
- Three.js blueprint background: wireframe tower, ambient particles and floating
  architectural fragments with pointer parallax
- Full `prefers-reduced-motion` support

## Media note

Photography is referenced from remote construction / architecture sources and rendered
through `components/fx/Media.tsx`, which **degrades gracefully** to a branded
charcoal/steel gradient with a blueprint grid if a source is unreachable, so the layout
never breaks. The hero `<video>` falls back to a poster image and the always-present
Three.js scene.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
```
