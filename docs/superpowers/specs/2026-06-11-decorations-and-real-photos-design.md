# Magadha Traditional Events — Decorations Section & Real Photos Design Spec

**Date:** 2026-06-11
**Status:** Approved
**Repo:** https://github.com/mogadampallyPradeep/magadha-events
**Builds on:** `2026-06-10-magadha-events-website-design.md`

## 1. Goal

The site currently presents the business as a **traditional caterer** with food-only
placeholder imagery (SVGs). The business is in fact a **full event organizer** that also
handles **decorations** (Indian-style traditional décor, balloons, flowers). This iteration:

1. Repositions the site from "caterer" to **caterer + decorator / complete event organizer**.
2. Adds a dedicated **Decorations & Stage Décor** section.
3. Replaces all SVG placeholders with **real, free-licensed photos** and expands the gallery
   so décor is visible alongside food.

**Non-goals (unchanged from the base spec):** no backend, no booking, no contact form. Every
contact path remains a `tel:` or `wa.me` deep link. Single-page static site, no build step.

## 2. Positioning Shift (catering + decorations)

So décor is a first-class offering rather than a bolt-on:

- **Hero tagline** broadens from *"Authentic Taste • Traditional Style • Quality Service"* to
  emphasize the full offering, e.g. **"Catering • Decorations • Complete Event Organizing"**.
  (The original tagline line can be kept as a secondary sub-line.)
- **Hero sub-text** broadens from "Traditional catering & event services" to convey catering
  **and** décor / event setup in Hyderabad.
- **About section** gains a sentence making explicit that the team handles **both food and
  décor/setup end-to-end** — stage, florals, balloons, themes — so the client can be a guest
  at their own event.
- **`<title>` / meta description / Open Graph** copy updated to mention decorations for SEO and
  richer link previews.

## 3. New Section — Decorations & Stage Décor

- **Placement:** after the Menu section, before Gallery (`id="decor"`).
- **Nav:** a new **"Décor"** link added between *Menu* and *Gallery*. Scroll-spy needs no code
  change — `initScrollSpy()` already observes every `section[id]`.
- **Layout:** a **photo-card grid** (`.deco-grid`) — visually distinct from the text-only
  service cards because each card is **image-topped** (photo on top, title + blurb below).

  | Card | Photo | Blurb |
  |------|-------|-------|
  | **Traditional & Stage Décor** | mandap / decorated stage | Mandaps, stage backdrops, traditional drapes & props for weddings and functions. |
  | **Floral Decorations** | marigold / rose floral setup | Fresh & artificial florals — garlands, entrance arches, table and mandap flowers. |
  | **Balloon Decorations** | balloon arch / backdrop | Balloon arches, backdrops and themed setups for birthdays, baby showers & receptions. |
  | **Themed Backdrops & Lighting** | haldi/mehndi or lit backdrop | Custom themes, photo backdrops, drapes and warm event lighting. |

- **CTA:** a WhatsApp button below the grid — **"💬 Plan my décor"** — `wa.me/917013791744`
  with pre-filled enquiry text, mirroring the Menu section's "Get a custom menu" pattern.
- **Services grid:** add a 7th card — icon 🌸, title **"Decorations & Stage Décor"**, short
  blurb, linking to `#decor`. The existing responsive `.card-grid` (3 → 2 → 1 col) reflows for
  7 cards with no CSS change.

## 4. Photos — Sourcing & Plan

- **Source:** [Pexels](https://www.pexels.com) — free for commercial use, **no attribution
  required**. Images are requested via Pexels CDN URL params (`?auto=compress&cs=tinysrgb&w=…`)
  so they arrive already compressed and correctly sized; **downloaded into `images/`** (Approach
  A — self-hosted, fast, reliable, offline-safe, owner-swappable).
- **Best-effort caveat:** strong matches will be sourced for Indian food, events, and décor
  (balloons / floral / mandap). If a category has no good free image, reuse a close match or
  keep a styled placeholder flagged for the owner to replace with a photo of their own work
  (ideal for a décor portfolio anyway).

**Image inventory (~13 unique JPGs):**

| Use | Count | Subjects | Target width |
|-----|-------|----------|--------------|
| Hero background | 1 | Traditional Indian wedding/event setup | ~1600px |
| Décor section cards | 4 | mandap/stage, floral, balloon arch, themed backdrop | ~900px |
| Gallery — food | 5 | banana-leaf thali, biryani, sweets platter, live chaat counter, tiffin/dosa | ~1200px |
| Gallery — events/service | 3 | buffet spread, dining/event setup, serving staff | ~1200px |
| Gallery — décor | 4 | reuse the 4 décor-card photos | — |

**Gallery:** grows **6 → 12 tiles** (5 food + 3 event + 4 décor). The existing `.gallery-grid`
(3 → 2 → 1 col responsive) and the lightbox need no structural change — more `<img>` tiles +
real JPGs. The lightbox reuses each tile's `src`, so ~1200px tiles enlarge acceptably.

**Filenames (descriptive):** `hero.jpg`, `decor-mandap.jpg`, `decor-floral.jpg`,
`decor-balloon.jpg`, `decor-theme.jpg`, `food-1.jpg`…`food-5.jpg`, `event-1.jpg`…`event-3.jpg`.
Old `gallery-*.svg` placeholders are removed.

## 5. Technical Changes Summary

- **`index.html`:** broaden hero tagline/sub + meta/OG copy; add About décor line; add Décor
  nav link; add 7th Services card; insert `#decor` section with `.deco-grid`; expand gallery to
  12 real-photo tiles with descriptive `alt` text + `loading="lazy"`; update `og:image` to a
  real JPG.
- **`css/style.css`:** add `.deco-grid` / `.deco-card` / `.deco-card img` styles (image-topped
  cards, on-theme maroon/gold, hover lift consistent with `.svc-card`); add `.deco-grid`
  responsive rules (3 → 2 → 1 col) alongside the existing breakpoints; change hero `background`
  `url("../images/hero.svg")` → `hero.jpg`.
- **`js/main.js`:** no change required (lightbox + scroll-spy already generic).
- **`images/`:** add ~13 downloaded Pexels JPGs; remove `gallery-*.svg` and `hero.svg`.
- **`README.md`:** update the "Swap images" section to reflect real JPGs + the Pexels source,
  and document the décor section content location.

## 6. Performance, SEO & Accessibility

- All gallery + décor-card images use `loading="lazy"`; hero remains a CSS background (no
  layout shift, loads with the page) with the maroon gradient blend so hero text stays readable.
- Pexels CDN params keep file sizes small; gallery ~1200px, décor cards ~900px, hero ~1600px.
- Descriptive `alt` text on every image. Color contrast and keyboard-navigable nav/lightbox
  unchanged from the base spec.
- `og:image` becomes a real photo for rich WhatsApp/social previews.

## 7. Out of Scope (YAGNI)

- No per-décor-item pricing, packages, or booking.
- No separate décor portfolio page (décor lives in the single-page scroll).
- No image CDN/build pipeline — Pexels CDN params handle sizing; files are committed as-is.
- Telugu translation (still optional / on request).
