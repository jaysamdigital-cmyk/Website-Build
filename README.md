# Jaspa Creative website

A one-page static site (the "Orbit" direction): plain HTML, CSS and JavaScript, with no build step.

## Files

- `index.html`: the page, its styles and its animation script
- `assets/content.js`: all services, sample work and process copy in one place
- `assets/kit.js`: shared motion helpers (smooth scroll, text splitting, cursor, video playback, contact form)
- `assets/lib/`: GSAP 3.12.5, ScrollTrigger and Lenis 1.1.13, self-hosted
- `assets/img`, `assets/vid`: sample work made in testing for a fictional brand (Northfield Coffee)
- `favicon.svg`, `og.jpg`, `robots.txt`, `vercel.json` (security headers, asset caching)

## Run it locally

Run `npx serve .` in this folder (videos and scripts need a local server, not a double-clicked file).

## Deploy on Vercel

Import the repository at vercel.com (Framework Preset: **Other**, no build command, default output directory). Every push to `main` redeploys.

## Before launch

- Swap the concept logo (seal with an italic J) for the final Jaspa Creative logo kit.
- Confirm `hello@jaspacreative.com` in `assets/content.js` is the real inbox. The form opens the visitor's email app; add a form service or a Vercel function to receive enquiries directly.
- Replace the Northfield Coffee samples with real client work.
- Add Instagram and LinkedIn links, a privacy page, and analytics if wanted.
