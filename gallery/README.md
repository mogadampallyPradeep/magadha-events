# Drop your gallery photos here

Put your real event photos (JPG, PNG, or WebP) in **this folder** and they will
automatically appear in the website's Gallery — no code changes needed.

## How to add photos
1. Copy your image files into this `gallery/` folder.
2. Name them in the order you want them shown, e.g. `01-mandap.jpg`, `02-thali.jpg`,
   `03-stage.jpg` … (numbers sort first, so they control the order).
3. Commit / push (or upload them on GitHub). The live site rebuilds and shows them all.

That's it. The gallery shows **every** image in this folder, in filename order.

## Tips
- Use ~1200px-wide images so they load fast on mobile.
- A readable filename becomes the image's caption/alt text (e.g. `mandap-decor.jpg`
  → "Mandap decor"), which is good for accessibility and SEO.
- While this folder is empty, the site shows its built-in sample photos instead.

## Local preview
After adding photos, run `node generate-gallery.js` from the repo root, then refresh
`http://localhost:8000`. (On the live Netlify site this runs automatically on every deploy.)

> `manifest.json` in this folder is auto-generated — you don't need to edit it.
