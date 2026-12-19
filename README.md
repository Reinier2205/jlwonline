# jlwonline

Marketing site for **JLW Plumbing** (24/7 emergency plumber, all around Johannesburg).
Plain HTML, CSS and a little JavaScript. No build step, no framework, no tracking.

## Run locally
Open `index.html` in a browser, or run `npx serve .`

## Publish on Cloudflare Pages
Create a Pages project from this repo with:
- Framework preset: None
- Build command: *(empty)*
- Build output directory: `/`
- Project name: `jlwonline` (gives `jlwonline.pages.dev`)

## Where to change things
- Phone number: search for `27812447205` and `081 244 7205` in `index.html` and `js/main.js`
- Colours and fonts: top of `css/style.css`
- Photos and logo: `assets/`

Fonts (Bricolage Grotesque, Inter) are self-hosted under the SIL Open Font License.
The contact form only builds a WhatsApp message; nothing is stored.

Phase 2 will add the quoting and back-office system behind a login.
