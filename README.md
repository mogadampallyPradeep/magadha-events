# Magadha Traditional Events — Website

Static brochure site (HTML/CSS/JS, no build step) for Magadha Traditional Events —
traditional catering & event services in Hyderabad.

## Edit content
All text lives in `index.html`. Menu items, services, and testimonials are **sample
content** — edit them directly. Phone numbers and WhatsApp links appear in the hero,
contact section, and floating bar (`tel:+917013791744`, `wa.me/917013791744`).

## Swap images
The site uses real **free-licensed JPG photos** (sourced from [Pexels](https://www.pexels.com),
free for commercial use, no attribution required), stored in `images/`:
- `hero.jpg` (~1600px) — hero background (set in `css/style.css`, `.hero` rule).
- `decor-mandap.jpg`, `decor-floral.jpg`, `decor-balloon.jpg`, `decor-theme.jpg` (~1200px) —
  Decorations section cards (also reused in the gallery).
- `food-1.jpg`…`food-5.jpg`, `event-1.jpg`…`event-3.jpg` (~1200px) — gallery tiles.

To use your own photos, drop JPGs into `images/` keeping the same filenames (or update the
`src` in `index.html` and the `og:image` meta). The Decorations section content (card titles
and blurbs) lives in the `<section id="decor">` block in `index.html`.

> **Tip:** the stock photos are generic Indian event images — swapping in real photos of your
> own catering and décor work will make the site far more convincing. Replace them anytime by
> overwriting the files in `images/` with the same names.

## Run locally
Open `index.html` in a browser, or run `python -m http.server` and visit
http://localhost:8000.

## Deploy (Netlify)
Connected to GitHub repo `mogadampallyPradeep/magadha-events`. Every push to `main`
auto-deploys.
- Build command: *(none)*
- Publish directory: repo root (`/`)

GitHub Pages is an alternative: enable Pages on the `main` branch, root folder.
