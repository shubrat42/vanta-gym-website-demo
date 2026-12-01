# VANTA — Gym Website Demo

A premium commercial fitness equipment and gym-build website, built as a front-end recreation exercise. Dark cinematic hero, oversized editorial typography, a pinned horizontal series showcase, filterable catalogue, and a validated enquiry form.

- Live demo: https://vanta-gym-website-demo.vercel.app
- Repository: https://github.com/shubrat42/vanta-gym-website-demo

## Stack

- React 18 + Vite 5
- Hand-written CSS (no UI, animation or icon libraries)
- Self-hosted Wix Madefor Display variable font
- Responsive WebP imagery generated with Sharp

## Getting started

```bash
npm install
npm run dev       # local dev server
npm run build     # production build to dist/
npm run preview   # preview the production build
```

## Structure

```
src/
  components/     Navbar, Hero, Intro, Categories, Showcase,
                  Equipment, Services, Contact, Footer
  data/site.js    Categories, series, equipment and service content
  styles.css      Design tokens, layout, animations, responsive rules
public/
  images/         Optimised WebP assets
  fonts/          Self-hosted variable font
source-images/    Original photography used by the image pipeline
scripts/          Sharp optimisation script
```

The scroll showcase (`src/components/Showcase.jsx`) pins a full-height stage and maps vertical scroll to horizontal movement. It writes transforms directly in `requestAnimationFrame`, switches to a swipe carousel below 900px, and falls back to a vertical stack for `prefers-reduced-motion`.

## Contact form

Without configuration, the form validates input and opens a prefilled email draft to the demo address. To POST submissions instead, set:

```bash
VITE_CONTACT_ENDPOINT=https://your-endpoint.example/contact
```

See `.env.example`.

## Image pipeline

Source files in `source-images/` are converted to responsive WebP variants in `public/images/`:

```bash
npm run optimize:images
```

## Deployment

Built for Vercel with the detected Vite preset: build command `npm run build`, output directory `dist`. The site is fully static.

All branding, contact details, social links and photography are placeholders for demonstration purposes.
