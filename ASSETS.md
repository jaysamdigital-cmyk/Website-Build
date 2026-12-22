# Assets

Every image, loop and placeholder used on the site, with its source and licence.
Anything marked **PLACEHOLDER** must be replaced or confirmed before launch.

## In use

| File | What | Source and licence | Status |
| --- | --- | --- | --- |
| `public/media/phillips/*.jpg` (27 stills) | Motion and 3D frames: Act 2 ad feed and creative wall, Act 3 film reel | Jason, Phillips Digital. Used with permission for this site. | Confirm with Jason that each frame may be shown, and how he wants to be credited |
| `public/media/loops/laser-grid.mp4`, `.webm` | Laser Grid Reveal loop, Act 3 | Jason, Phillips Digital. Recompressed: 576x720, no audio, H.264 CRF 28 faststart (604 KB) and VP9 (590 KB) | Real |
| `public/media/phillips/laser-grid.jpg` | Poster for the loop | Frame at 2 s from the clip above | Real |
| `public/media/film/wide/*.webp` (264 frames, 1280x720) and `public/media/film/tall/*.webp` (264 frames, 540x960) | Hero film, one continuous shot from the big bang to the J, scrubbed by scroll | Rendered for JASPA in three.js (bang, debris, particle galaxy, atom and J made in code). Real Hubble photographs inside it, all ESA/Hubble, CC BY 4.0, credit shown in the hero and the footer: Crab Nebula (heic0515a): NASA, ESA and Allison Loll/Jeff Hester (Arizona State University), acknowledgement Davide De Martin (ESA/Hubble). Whirlpool Galaxy M51 (heic0506a): NASA, ESA, S. Beckwith (STScI) and The Hubble Heritage Team (STScI/AURA). Omega Centauri star colours (heic0809a): NASA, ESA and the Hubble Heritage Team (STScI/AURA), acknowledgement A. Cool (San Francisco State Univ.) and J. Anderson (STScI) | Real |
| `app/icon.svg`, `components/ui/Logo.tsx` | JASPA mark (J and signal diamond) | Drawn for JASPA in an earlier session | PLACEHOLDER until the final logo is designed (logo-design skill on your Mac) |
| `app/opengraph-image.tsx` | Social share image, generated at build time | Made in code | Real |
| Fonts | Inter Tight, Instrument Serif, Anton, JetBrains Mono | Google Fonts, SIL Open Font Licence 1.1, self-hosted by `next/font` | Real |

## Placeholders in code

Search the code for `PLACEHOLDER`.

- Case studies: three slots in `content/cases.ts`, each shown as "Case study coming soon".
- Ads dashboard figures: labelled "Example figures" on screen (`content/copy.ts`, `ads.counters`).
- Search results card in Act 4: labelled "Illustration only".
- Founders on /about: names, bios and photos.
- Company details, social handles, and the privacy and cookie policy text.
- Booking link: set `NEXT_PUBLIC_BOOKING_URL` (Cal.com or Calendly). Until then the site shows the email fallback.

## Briefs to run through Hyper (on your Mac)

Heavy generation is not done here. Run these and drop the results in `public/media/`.

1. **Hero poster** (2560x1440 WebP, under 300 KB): a black stage with a soft, slowly turning field of warm light particles, film grain, one faint ember-orange glow just below centre. No text. Used until the WebGL hero loads, and on phones with low memory.
2. **Hero fallback loop** (1280x720, 6 s seamless, no audio): the same particle field drifting. For phones without WebGL.
3. **Film reel loops** (up to 8, 720p max, 4 to 6 s seamless, no audio, under 1.5 MB each after FFmpeg): short product, UGC-style and motion clips with tungsten-warm grading. Mix of 9:16 and 16:9. Until these exist the reel uses the Phillips Digital stills and the Laser Grid loop.
4. **Founder portraits** (1200x1500): to replace the placeholders on /about.

Compress every video with FFmpeg: H.264 MP4 plus WebM, CRF about 28, 720p max, no audio, `-movflags +faststart`.
