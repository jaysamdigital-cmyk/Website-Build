# JASPA: Flight path

The chosen design for the new JASPA site, in the Slate colours. Plain HTML, CSS and JavaScript with no build step.

- `orbit.html`: the Flight path site
- `index.html`: overview of all six design routes (`relief`, `glass`, `line`, `letters` and `silk` are the earlier ones)
- `shared.js`, `shared.css`, `lib/`, `img/`: logo, copy, scrolling and media
- `api/enquiry.mjs`: emails the booking form through Resend, written for Vercel

Run it locally with `npx serve .` in this folder.

## Before launch

1. Move the site to the root of the repository, with `orbit.html` as `index.html` and `api/` beside it.
2. In Vercel, set `RESEND_API_KEY` and `ENQUIRY_TO`.
3. In the page, set `SEND_TO = '/api/enquiry'`. While it is empty, the form sends nothing and says so.
4. Remove `hello@jaspacreative.com` from `shared.js`. It is not a working inbox.
5. Replace the three client project placeholders and add a privacy note.

Parked: flowers that bloom on the logo (`FLOWERS` in `orbit.html`) and five other colour schemes (add `#c=1` to `#c=5` to the address).
