# JASPA Creative website: "From dark to signal"

One long scroll journey in five acts (brand, ads, content, web), then proof, process and the call to action.
Next.js (App Router), TypeScript, Tailwind CSS 4, GSAP with ScrollTrigger and plugins, Lenis, Motion, React Three Fiber.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run lint       # type check
```

Node 20.9 or newer.

## Edit the copy

All words live in `content/`:

- `content/copy.ts`: every headline, line and button on the site, the email address and company details.
- `content/services.ts`: the four services (nav, footer, structured data).
- `content/cases.ts`: case studies.
- `content/reel.ts`: frames in the Act 3 film reel.

Rules: UK English, short sentences, no em dashes, no invented results, clients or testimonials.
Example data must stay labelled as example data on screen.

## Add a case study

1. Open `content/cases.ts` and fill in a slot (or add one): title, client, services, challenge, what we did, media.
2. Set `placeholder: false`. The page then appears in the sitemap and in search.
3. Only add `results` with real figures the client has agreed to publish.
4. Put images in `public/media/work/<slug>/`.

## Swap assets

See `ASSETS.md` for every asset, its licence and what is still a placeholder.
Video: H.264 MP4 plus WebM, 720p max, no audio, under 1.5 MB, with a poster image.

## Booking

Set `NEXT_PUBLIC_BOOKING_URL` to your Cal.com or Calendly link (in Vercel: Project, Settings, Environment Variables).
Without it, the site shows the email address instead.

## Structure

```
app/                 pages, layout (fonts, motion provider, nav, footer), sitemap, robots, OG image
components/acts/     one folder per act
components/ui/       nav, footer, logo, motion toggle
content/             all copy and data
lib/                 gsap.ts (plugins registered once), motion.ts (motion tokens), lenis.ts, useReducedMotion.ts
styles/              tokens.css (colours, type, spacing), globals.css
.claude/skills/      GSAP (MIT), frontend-design (Apache-2.0) and React view transitions (MIT) skills
```

## Reduced motion

The site follows the OS setting, and the "Reduce motion" toggle in the nav overrides it (saved in the browser).
Reduced motion turns off smooth scrolling, pinning, WebGL and autoplay. Nothing is hidden.

## Deploying

Pushes to a branch get a Vercel preview. Nothing goes to production without the owner's OK.

## Credits

Motion and 3D stills and the Laser Grid clip: Jason, Phillips Digital, used with permission. See `ASSETS.md`.
