# Magadha Traditional Events — Website

Static brochure site (HTML/CSS/JS, no build step) for Magadha Traditional Events —
traditional catering & event services in Hyderabad.

## Edit content
All text lives in `index.html`. Menu items, services, and testimonials are **sample
content** — edit them directly. Phone numbers and WhatsApp links appear in the hero,
contact section, and floating bar (`tel:+917013791744`, `wa.me/917013791744`).

## Swap images
The current images are on-theme **SVG placeholders** (`hero.svg`, `gallery-1.svg` …
`gallery-6.svg`). To use real photos, drop JPGs into `images/` and update the `src` in
`index.html` (gallery) and the `background` `url(...)` in `css/style.css` (hero), plus the
`og:image` meta in `index.html`. Use ~1600px-wide JPGs for the hero, ~800px for gallery tiles.

## Run locally
Open `index.html` in a browser, or run `python -m http.server` and visit
http://localhost:8000.

## Deploy (Netlify)
Connected to GitHub repo `mogadampallyPradeep/magadha-events`. Every push to `main`
auto-deploys.
- Build command: *(none)*
- Publish directory: repo root (`/`)

GitHub Pages is an alternative: enable Pages on the `main` branch, root folder.
