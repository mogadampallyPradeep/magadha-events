# Magadha Traditional Events — Website Design Spec

**Date:** 2026-06-10
**Status:** Approved
**Repo:** https://github.com/mogadampallyPradeep/magadha-events

## 1. Goal & Audience

A free, fast, mobile-first **static brochure website** for *Magadha Traditional Events*, a
traditional catering & event services business in Hyderabad led by Jagdeep R.

**Primary visitor action:** Call or WhatsApp the business to enquire about an event.
There is no backend, no online booking, and no contact form — every "contact" path is a
`tel:` or WhatsApp deep link. This keeps the site 100% static, free to host, and impossible
to break server-side.

**Success criteria:**
- A visitor on a phone can reach a Call/WhatsApp button within one tap from anywhere on the page.
- Loads fast on mobile data.
- Looks premium and trustworthy ("Royal Maroon & Gold" traditional aesthetic).
- Deployable for free and updatable by pushing to GitHub.

## 2. Tech Approach

- **Plain static site:** hand-written `HTML` + `CSS` + a small amount of vanilla `JavaScript`.
  No framework, no build step, no dependencies.
- **Rationale:** for a single-page brochure, a static-site generator (Astro/Eleventy) or SPA
  framework (React) adds build tooling and maintenance for no visible benefit. Plain files load
  instantly and never break on dependency updates.
- **Project files:**
  ```
  magadha-events/
    index.html
    css/style.css
    js/main.js
    images/              # stock placeholders, swappable
    favicon.ico / icon
    robots.txt
    sitemap.xml
    README.md
  ```

## 3. Deployment

- **Source of truth:** GitHub repo `mogadampallyPradeep/magadha-events`.
- **Live hosting:** **Netlify**, connected to the GitHub repo — auto-deploys on every push.
  Free `https://<name>.netlify.app` URL (renameable). Custom domain can be added free later.
- **Alternative:** GitHub Pages can serve the same repo directly (one-click) if Netlify is not desired.
- `.superpowers/` and other local-only artifacts are git-ignored.

## 4. Page Structure (single-page scroll)

Sticky top navigation with smooth-scroll anchor links, plus a **floating Call + WhatsApp
button bar** that is always visible (bottom bar on mobile). Sections, top to bottom:

1. **Hero** — 🦚 Magadha Traditional Events, tagline *"Authentic Taste • Traditional Style •
   Quality Service"*, prominent **Call Now** + **WhatsApp** buttons, background food/event image.
2. **About Us** — short story: traditional catering & event services led by Jagdeep R, serving Hyderabad.
3. **Services** — responsive card grid: Weddings, Engagements & Receptions, Birthdays,
   House functions / Pujas, Corporate events, Festivals. Each card: icon + short blurb.
4. **Menu / Cuisine** — sample menu by category: South Indian, North Indian, Tiffins / Breakfast,
   Sweets & Desserts, Live Counters. Marked as "sample — fully customizable per event."
5. **Gallery** — responsive photo grid (free stock images of Indian food/events, swappable),
   click-to-enlarge lightbox.
6. **Testimonials** — 3–4 customer reviews with name + event type.
7. **Contact** — both phone numbers, WhatsApp, office address, embedded Google Map, service-area
   note (Hyderabad & surrounding). Footer with copyright.

**Content:** All copy, the menu, and testimonials are **AI-generated sample content**, clearly
editable. Gallery/hero images are **free stock placeholders** to be swapped for real photos later.

## 5. Visual Design

- **Theme — Royal Maroon & Gold:**
  - Maroon: `#5c0a1f`, `#7a0e29`, `#9b1530`
  - Gold: `#e8b94f`, `#f6d68a`
  - Cream background: `#fbf3e0`
  - Dark text on cream; gold/cream text on maroon.
- **Typography:** elegant serif headings (Google Font *Playfair Display* or *Cormorant*),
  clean sans-serif body (*Poppins* or *Inter*).
- **Accents:** subtle peacock-feather / mandala motifs, gold dividers between sections.
- **Responsive:** mobile-first; floating call/WhatsApp bar at bottom on mobile.

## 6. Contact Behavior

- **Call** → `tel:+917013791744` (primary) and `tel:+919966697643` (secondary) both shown.
- **WhatsApp** → `https://wa.me/917013791744?text=<pre-filled enquiry>`.
- **Map** → embedded Google Maps iframe for: *313 - Tirumala Apartments, Yusufguda Checkpost,
  Jubilee Hills, Hyderabad, Telangana – 500045*.

## 7. Performance, SEO & Accessibility

- Optimized images, lazy-loading for gallery.
- Meta title + description; Open Graph tags for rich WhatsApp/social link previews.
- Favicon derived from the 🦚 theme.
- `sitemap.xml` + `robots.txt`.
- Alt text on all images, WCAG-adequate color contrast, keyboard-navigable nav and lightbox.

## 8. Language

English, using the existing tagline. (Optional Telugu tagline line can be added on request.)

## 9. Out of Scope (YAGNI)

- No backend, database, CMS, or login.
- No online booking / payment.
- No contact form (Call/WhatsApp only).
- No multi-page routing.
- No analytics (can be added later if desired).
