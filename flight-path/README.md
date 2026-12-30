# JASPA: Flight path

The chosen design for the new JASPA site, in the Slate colours. Plain HTML, CSS and JavaScript with no build step.

- `orbit.html`: the Flight path site
- `index.html`: overview of all six design routes (`relief`, `glass`, `line`, `letters` and `silk` are the earlier ones)
- `shared.js`, `shared.css`, `lib/`, `img/`: logo, copy, scrolling and media
- `privacy.html`: draft privacy note for the booking form, to be checked by JASPA

Run it locally with `npx serve .` in this folder.

## Before launch

1. Get an access key from web3forms.com for the inbox that receives enquiries, and put it in `FORM_KEY` in `orbit.html`. The key is made to be public. While it is empty, the form sends nothing and says so.
2. Send a test enquiry and check that it arrives.
3. Check the privacy note, then remove its `noindex` tag.
4. Replace the three client project placeholders.
5. Move the site to the root of the repository, with `orbit.html` as `index.html`, and update the logo link in `privacy.html`.

The earlier routes still show `hello@jaspacreative.com`, which is not a working inbox. Do not launch them as they are.

Parked: flowers that bloom on the logo (`FLOWERS` in `orbit.html`) and five other colour schemes (add `#c=1` to `#c=5` to the address).
