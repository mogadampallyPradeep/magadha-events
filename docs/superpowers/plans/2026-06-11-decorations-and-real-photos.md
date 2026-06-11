# Decorations Section & Real Photos Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reposition the Magadha site from "caterer" to "caterer + decorator / complete event organizer", add a dedicated Decorations & Stage Décor section, and replace all SVG placeholders with real free-licensed photos (gallery expanded 6 → 12 tiles).

**Architecture:** Edits to the existing single-page static site — `index.html` (markup/copy/meta), `css/style.css` (new `.deco-grid`/`.deco-card` block + hero background swap), and `images/` (download ~13 Pexels JPGs, remove old SVGs). No JS change needed — the lightbox and scroll-spy already operate generically over `.gallery-item img` and `section[id]`. No framework, no build step.

**Tech Stack:** HTML5, CSS3 (custom properties, grid, media queries), existing vanilla JS, Pexels CDN for royalty-free imagery (free for commercial use, no attribution required).

**Verification note:** No unit-test runner exists for a static site. Each task is verified by serving the site (`python -m http.server` → http://localhost:8000) and confirming the described rendered behavior. A server is already running on port 8000 during this session. Commit after each task. Commits go directly to `main` (this repo's convention); no `Co-Authored-By` lines.

---

## File Structure

```
magadha-events/
  index.html            # MODIFY — hero/meta copy, nav link, 7th service card, new #decor section, 12 gallery tiles
  css/style.css         # MODIFY — add .decor/.deco-grid/.deco-card block; hero background svg→jpg
  js/main.js            # NO CHANGE — lightbox + scroll-spy already generic
  images/               # ADD ~13 Pexels JPGs; REMOVE gallery-*.svg + hero.svg
  README.md             # MODIFY — image swap notes (real JPGs, Pexels source) + décor content location
```

Responsibilities (unchanged boundaries): all content/markup in `index.html`; all styling in `css/style.css` organized `:root` → reset → utilities → per-section → responsive; behavior in `js/main.js`.

**Final image filenames** (used across Tasks 3–5 — keep identical):
`hero.jpg`, `decor-mandap.jpg`, `decor-floral.jpg`, `decor-balloon.jpg`, `decor-theme.jpg`,
`food-1.jpg`…`food-5.jpg`, `event-1.jpg`…`event-3.jpg` (13 files).

---

## Task 1: Positioning shift — hero, About, and meta copy

**Files:**
- Modify: `index.html` (`<head>` meta/title; hero `.hero-tagline`/`.hero-sub`; About first paragraph + `.about-points`)

- [ ] **Step 1: Update `<title>` and meta description**

Replace the existing `<title>` (line ~6) and `<meta name="description">` (line ~7):

```html
  <title>Magadha Traditional Events — Catering & Decorations in Hyderabad</title>
  <meta name="description" content="Magadha Traditional Events — catering, decorations & complete event organizing in Hyderabad. Weddings, functions, corporate events. Call +91 70137 91744." />
```

- [ ] **Step 2: Update the Open Graph title + description** (lines ~9–10)

```html
  <meta property="og:title" content="Magadha Traditional Events — Catering, Decorations & Events, Hyderabad" />
  <meta property="og:description" content="Catering, decorations and complete event organizing in Hyderabad. Weddings, functions, corporate events. Call +91 70137 91744." />
```

- [ ] **Step 3: Broaden the hero tagline + sub-text** (replace the two lines inside `.hero-content`, ~lines 42–43)

```html
      <p class="hero-tagline">Catering &bull; Decorations &bull; Complete Event Organizing</p>
      <p class="hero-sub">Traditional catering &amp; event decorations in Hyderabad &mdash; we handle the food, the décor, and everything in between</p>
```

- [ ] **Step 4: Add a décor line to the About section** (replace the second About paragraph, ~lines 63–64)

```html
          <p>From intimate house functions and pujas to grand weddings and corporate gatherings,
          we handle the catering, presentation, and service so you can be a guest at your own
          celebration. Every menu is customised to your taste, your traditions, and your budget.</p>
          <p>We don't stop at the food. Our team also takes care of <strong>decorations and
          setup</strong> — traditional stage and mandap décor, fresh florals, balloon themes, and
          warm event lighting — so your celebration looks as good as it tastes, all from one team.</p>
```

- [ ] **Step 5: Add a décor bullet to `.about-points`** (replace the closing `</ul>` block, ~lines 65–70, adding one `<li>`)

```html
          <ul class="about-points">
            <li>🍲 Authentic traditional recipes</li>
            <li>👨‍🍳 Experienced kitchen &amp; service team</li>
            <li>🎯 Menus customised per event</li>
            <li>🌸 Catering + décor under one roof</li>
            <li>🤝 Reliable, on-time service</li>
          </ul>
```

- [ ] **Step 6: Verify**

Reload http://localhost:8000. Expected: hero tagline now reads "Catering • Decorations • Complete Event Organizing"; hero sub mentions décor; About has a second paragraph about decorations and a 5th bullet "🌸 Catering + décor under one roof". View source → `<title>` and OG tags mention decorations. No layout breakage (the `.about-points` grid reflows from 4 → 5 items).

- [ ] **Step 7: Commit**

```bash
git add index.html
git commit -m "feat: reposition site as catering + decorations / event organizer"
```

---

## Task 2: Add "Décor" nav link and a 7th Services card

**Files:**
- Modify: `index.html` (nav `.nav-links`; Services `.card-grid`)

- [ ] **Step 1: Add the "Décor" nav link** (in `.nav-links`, between the Menu and Gallery anchors, ~lines 29–30)

```html
        <a href="#menu">Menu</a>
        <a href="#decor">Décor</a>
        <a href="#gallery">Gallery</a>
```

- [ ] **Step 2: Add the 7th Services card** (append inside `.card-grid` in the Services section, after the "Festivals & Get-togethers" card, ~line 94)

```html
        <a class="svc-card" href="#decor"><div class="svc-icon">🌸</div><h3>Decorations &amp; Stage Décor</h3><p>Traditional stage &amp; mandap décor, florals, balloon themes, and event lighting — see our Décor section.</p></a>
```

Note: this card is an `<a>` (not `<article>`) so the whole card links to `#decor`. Grid blockifies it, and the reset already sets `a { color: inherit; text-decoration: none; }`, so it renders identically to the other cards.

- [ ] **Step 3: Verify**

Reload. Expected: nav now shows About · Services · Menu · Décor · Gallery · Contact · 📞 Call. Services grid shows 7 cards; the new 🌸 "Decorations & Stage Décor" card hovers/lifts like the others and clicking it smooth-scrolls toward `#decor` (the section doesn't exist yet — it will jump to the next section / page bottom for now; that's expected until Task 3). On mobile the menu still collapses into the hamburger.

- [ ] **Step 4: Commit**

```bash
git add index.html
git commit -m "feat: add Décor nav link and Decorations service card"
```

---

## Task 3: Add the Decorations & Stage Décor section

**Files:**
- Modify: `index.html` (insert new `<section id="decor">` between the Menu section's closing `</section>` and the Gallery section, ~line 114)
- Modify: `css/style.css` (append `.decor` / `.deco-grid` / `.deco-card` block before the `/* ---------- Responsive ---------- */` divider, then add responsive rules)

- [ ] **Step 1: Insert the Décor section markup** (immediately after the Menu `</section>`, before `<section class="section gallery" ...>`)

```html
  <section class="section decor" id="decor">
    <div class="container">
      <h2 class="section-title">Decorations &amp; Stage Décor</h2>
      <div class="gold-divider"></div>
      <p class="section-subtitle">Traditional Indian décor, florals, balloons &amp; themed setups — under the same roof as the catering</p>
      <div class="deco-grid">
        <article class="deco-card">
          <img src="images/decor-mandap.jpg" alt="Traditional decorated wedding mandap and stage" loading="lazy" />
          <div class="deco-body"><h3>Traditional &amp; Stage Décor</h3><p>Mandaps, stage backdrops, traditional drapes and props for weddings and functions.</p></div>
        </article>
        <article class="deco-card">
          <img src="images/decor-floral.jpg" alt="Marigold and rose floral event decoration" loading="lazy" />
          <div class="deco-body"><h3>Floral Decorations</h3><p>Fresh and artificial florals — garlands, entrance arches, table and mandap flowers.</p></div>
        </article>
        <article class="deco-card">
          <img src="images/decor-balloon.jpg" alt="Balloon arch and themed party backdrop" loading="lazy" />
          <div class="deco-body"><h3>Balloon Decorations</h3><p>Balloon arches, backdrops and themed setups for birthdays, baby showers and receptions.</p></div>
        </article>
        <article class="deco-card">
          <img src="images/decor-theme.jpg" alt="Themed event backdrop with warm decorative lighting" loading="lazy" />
          <div class="deco-body"><h3>Themed Backdrops &amp; Lighting</h3><p>Custom themes, photo backdrops, drapes and warm event lighting for any occasion.</p></div>
        </article>
      </div>
      <div class="deco-cta-wrap">
        <a class="btn btn-wa" href="https://wa.me/917013791744?text=Hi%2C%20I%27d%20like%20to%20plan%20decorations%20for%20my%20event." target="_blank" rel="noopener">💬 Plan my décor</a>
      </div>
    </div>
  </section>
```

- [ ] **Step 2: Append the Décor CSS** (in `css/style.css`, after the Menu block, before `/* ---------- Responsive ---------- */`)

```css
/* ---------- Decorations ---------- */
.decor { background: #fff7ea; }
.deco-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 22px; }
.deco-card { background: var(--white); border-radius: 12px; overflow: hidden;
  box-shadow: 0 4px 14px rgba(92,10,31,.06); transition: transform .15s, box-shadow .15s; }
.deco-card:hover { transform: translateY(-4px); box-shadow: 0 10px 24px rgba(92,10,31,.12); }
.deco-card img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; }
.deco-body { padding: 20px 22px; }
.deco-body h3 { color: var(--maroon-900); font-size: 1.15rem; border-bottom: 2px solid var(--gold-500); padding-bottom: 8px; margin-bottom: 10px; }
.deco-body p { color: var(--muted); font-size: .95rem; }
.deco-cta-wrap { text-align: center; margin-top: 32px; }
```

- [ ] **Step 3: Add the Décor responsive rule** (inside the `@media (max-width: 760px)` block in `css/style.css`, alongside the existing `.about-grid`/`.contact-grid` overrides, add one line)

```css
  .deco-grid { grid-template-columns: 1fr; }
```

- [ ] **Step 4: Verify**

Reload and click **Décor** in the nav. Expected: a `#fff7ea`-background section titled "Decorations & Stage Décor" with a 2×2 grid of image-topped cards (images show broken-image boxes until Task 5 — layout/spacing must still be correct, cards equal height). Each card has a gold-underlined title + blurb and lifts on hover. Below the grid, a green "💬 Plan my décor" button opens WhatsApp with pre-filled text. Scroll-spy highlights "Décor" in the nav when the section is centered. On mobile width the grid collapses to one column.

- [ ] **Step 5: Commit**

```bash
git add index.html css/style.css
git commit -m "feat: add Decorations & Stage Décor section"
```

---

## Task 4: Expand gallery to 12 tiles and point hero/OG at real JPGs

**Files:**
- Modify: `index.html` (replace the 6 `.gallery-item` tiles with 12; update `og:image`)
- Modify: `css/style.css` (hero `background` `hero.svg` → `hero.jpg`)

- [ ] **Step 1: Replace the gallery tiles** (replace the entire `.gallery-grid` contents, ~lines 120–127, with these 12 tiles)

```html
      <div class="gallery-grid">
        <button class="gallery-item"><img src="images/food-1.jpg" alt="Traditional South Indian feast on a banana leaf" loading="lazy" /></button>
        <button class="gallery-item"><img src="images/decor-mandap.jpg" alt="Decorated wedding mandap and stage" loading="lazy" /></button>
        <button class="gallery-item"><img src="images/food-2.jpg" alt="Fragrant biryani served at a function" loading="lazy" /></button>
        <button class="gallery-item"><img src="images/decor-floral.jpg" alt="Marigold and rose floral decoration" loading="lazy" /></button>
        <button class="gallery-item"><img src="images/event-1.jpg" alt="Catering buffet spread at an event" loading="lazy" /></button>
        <button class="gallery-item"><img src="images/food-3.jpg" alt="Assorted Indian sweets platter" loading="lazy" /></button>
        <button class="gallery-item"><img src="images/decor-balloon.jpg" alt="Balloon arch and themed backdrop" loading="lazy" /></button>
        <button class="gallery-item"><img src="images/food-4.jpg" alt="Live chaat counter at an event" loading="lazy" /></button>
        <button class="gallery-item"><img src="images/event-2.jpg" alt="Elegant wedding dining setup" loading="lazy" /></button>
        <button class="gallery-item"><img src="images/decor-theme.jpg" alt="Themed backdrop with warm event lighting" loading="lazy" /></button>
        <button class="gallery-item"><img src="images/food-5.jpg" alt="Tiffins and dosa breakfast spread" loading="lazy" /></button>
        <button class="gallery-item"><img src="images/event-3.jpg" alt="Service team plating food at an event" loading="lazy" /></button>
      </div>
```

- [ ] **Step 2: Update `og:image` to a real JPG** (in `<head>`, ~line 11)

```html
  <meta property="og:image" content="images/hero.jpg" />
```

- [ ] **Step 3: Point the hero background at `hero.jpg`** (in `css/style.css`, the `.hero` rule, ~line 47 — change only the `url(...)`)

```css
    url("../images/hero.jpg"); background-size: cover; background-position: center; background-blend-mode: multiply; }
```

- [ ] **Step 4: Verify**

Reload. Expected: Gallery now shows a 12-tile grid (3 cols desktop / 2 / 1) interleaving food, décor, and event subjects (broken-image boxes until Task 5 — the grid layout and `aspect-ratio` tiles must stay uniform). The lightbox still opens on tile click (it operates on `.gallery-item img` generically). Hero still renders (maroon gradient shows; the JPG layer 404s until Task 5 — that's expected and the gradient keeps text readable).

- [ ] **Step 5: Commit**

```bash
git add index.html css/style.css
git commit -m "feat: expand gallery to 12 tiles, point hero/OG at real photos"
```

---

## Task 5: Source and download real photos; remove old SVGs

**Files:**
- Create: the 13 JPGs listed under "Final image filenames" into `images/`
- Delete: `images/gallery-1.svg`…`images/gallery-6.svg`, `images/hero.svg`

- [ ] **Step 1: Source each photo from Pexels**

For each row below, find a suitable free photo on Pexels (license: free for commercial use, no attribution). Use `WebSearch` with the query (e.g. search `pexels.com south indian thali banana leaf`), open the photo page, and take its numeric photo ID. Pexels direct-download URLs follow this pattern (the `?auto=compress&cs=tinysrgb&w=<width>` params return an already-resized, compressed JPG):

```
https://images.pexels.com/photos/<ID>/pexels-photo-<ID>.jpeg?auto=compress&cs=tinysrgb&w=<width>
```

| File | Subject / search query | Width |
|------|------------------------|-------|
| `hero.jpg` | indian wedding stage decoration / decorated event hall | 1600 |
| `decor-mandap.jpg` | indian wedding mandap decoration | 1200 |
| `decor-floral.jpg` | marigold flower decoration indian | 1200 |
| `decor-balloon.jpg` | balloon arch decoration party backdrop | 1200 |
| `decor-theme.jpg` | event stage decoration lighting / haldi backdrop | 1200 |
| `food-1.jpg` | south indian thali banana leaf | 1200 |
| `food-2.jpg` | biryani | 1200 |
| `food-3.jpg` | indian sweets platter mithai | 1200 |
| `food-4.jpg` | indian street food chaat | 1200 |
| `food-5.jpg` | dosa breakfast / indian tiffin | 1200 |
| `event-1.jpg` | catering buffet spread | 1200 |
| `event-2.jpg` | wedding banquet dining setup | 1200 |
| `event-3.jpg` | catering staff serving food | 1200 |

- [ ] **Step 2: Download into `images/`** (PowerShell — one call per file; substitute each resolved URL)

```powershell
$dst = "C:\Users\PradeepKumar\Source\Repos\magadha-events\images"
# Example (repeat for all 13, using each file's resolved Pexels URL + width from the table):
Invoke-WebRequest -Uri "https://images.pexels.com/photos/<ID>/pexels-photo-<ID>.jpeg?auto=compress&cs=tinysrgb&w=1200" -OutFile "$dst\food-1.jpg"
Invoke-WebRequest -Uri "https://images.pexels.com/photos/<ID>/pexels-photo-<ID>.jpeg?auto=compress&cs=tinysrgb&w=1600" -OutFile "$dst\hero.jpg"
```

**Fallback (no broken images allowed):** if a specific subject has no good free photo or a download fails, reuse the closest successfully-downloaded photo by copying it to the missing filename (`Copy-Item "$dst\decor-floral.jpg" "$dst\decor-theme.jpg"`), and record that filename under a "Photos to replace" note in `README.md` (Task 6) so the owner can swap in a photo of their own work. Every one of the 13 filenames must exist as a valid JPG at the end of this step.

- [ ] **Step 3: Confirm all 13 files exist and are non-trivial** (PowerShell)

```powershell
Get-ChildItem "C:\Users\PradeepKumar\Source\Repos\magadha-events\images\*.jpg" | Select-Object Name, Length
```

Expected: 13 `.jpg` files listed, each `Length` > 10000 bytes (a few KB would indicate a failed/HTML download — re-fetch those).

- [ ] **Step 4: Remove the old SVG placeholders**

```powershell
git rm "images/gallery-1.svg" "images/gallery-2.svg" "images/gallery-3.svg" "images/gallery-4.svg" "images/gallery-5.svg" "images/gallery-6.svg" "images/hero.svg"
```

- [ ] **Step 5: Verify**

Reload http://localhost:8000. Expected: hero shows a real photographed background under the maroon blend (text still readable); the Décor section's 4 cards show real décor photos; the Gallery shows 12 real photos (food + décor + events); clicking any gallery tile opens the lightbox with the full image; Escape / backdrop / ✕ close it. No broken-image icons anywhere. Check the browser Network tab → no 404s for `images/*.jpg`, and no requests for the removed `*.svg`.

- [ ] **Step 6: Commit**

```bash
git add images/
git commit -m "feat: add real Pexels photos (hero, décor, gallery); remove SVG placeholders"
```

---

## Task 6: Update README image documentation

**Files:**
- Modify: `README.md` (the "Swap images" section)

- [ ] **Step 1: Replace the "Swap images" section** (lines ~11–15) with the JPG/Pexels reality

```markdown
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

> **Photos to replace:** any filenames listed here were stock fallbacks — swap them for real
> photos of your own catering/décor work before launch. (Remove this note once done.)
```

- [ ] **Step 2: Verify**

Open `README.md`. Expected: the "Swap images" section lists the real JPG filenames, the Pexels source, and where décor content lives. If Task 5 used any fallback copies, their filenames are listed under "Photos to replace"; otherwise that note can be left as a generic reminder or removed.

- [ ] **Step 3: Commit**

```bash
git add README.md
git commit -m "docs: update image swap notes for real photos and décor section"
```

---

## Task 7: Push to GitHub (auto-deploys via Netlify)

**Files:** none (deployment).

- [ ] **Step 1: Push to `main`**

```bash
git push origin main
```

Expected: all task commits appear at https://github.com/mogadampallyPradeep/magadha-events and Netlify auto-deploys (no build command; publish dir is repo root).

- [ ] **Step 2: Verify on the live URL**

Open the Netlify URL on desktop and phone. Confirm: hero photo + broadened tagline; About mentions décor; Services shows the 🌸 Decorations card; the Décor section renders 4 photo cards + "Plan my décor" WhatsApp button; Gallery shows 12 real photos with a working lightbox; Call/WhatsApp links work on mobile; no broken images and no console 404s.

---

## Self-Review

**Spec coverage:**
- §2 Positioning shift (hero tagline/sub, About line + bullet, title/meta/OG copy) → Task 1 ✓
- §3 New Décor section (placement after Menu, nav link, `.deco-grid` 4 image-topped cards, "Plan my décor" CTA, 7th Services card) → Tasks 2 & 3 ✓
- §4 Photos — Pexels source, CDN resize params, download to `images/`, best-effort + fallback, ~13-file inventory, gallery 6→12 (5 food + 3 event + 4 décor reused), descriptive filenames, remove old SVGs → Tasks 4 & 5 ✓
- §5 Technical changes (index.html copy/nav/card/section/gallery/og:image; CSS deco block + hero swap; no JS change; README) → Tasks 1–6 ✓
- §6 Performance/SEO/accessibility (lazy-load on all gallery+décor imgs, hero CSS background with gradient blend, real og:image, descriptive alt text) → Tasks 3, 4, 5 ✓
- §7 Out of scope (no pricing/booking, no separate portfolio page, no build pipeline) respected — no such tasks added ✓

**Placeholder scan:** No "TBD"/"TODO" steps. The image task uses concrete Pexels URL patterns + an explicit no-broken-images fallback rather than a vague "add images". Photo IDs are intentionally resolved at execution time via WebSearch (they cannot be known when authoring) — the procedure and URL pattern are fully specified.

**Type/name consistency:** Image filenames are identical across Tasks 3 (décor cards: `decor-mandap/floral/balloon/theme.jpg`), 4 (gallery reuses the same four + `food-1..5`, `event-1..3`), 5 (download + verify list), and 6 (README). CSS selectors introduced in Task 3 (`.decor`, `.deco-grid`, `.deco-card`, `.deco-body`, `.deco-cta-wrap`) are self-contained and reused only within that task. The `#decor` id is referenced by the nav link (Task 2), the Services card href (Task 2), and defined by the section (Task 3). Existing classes reused unchanged: `.section`, `.section-title`, `.gold-divider`, `.section-subtitle`, `.btn`/`.btn-wa`, `.gallery-grid`/`.gallery-item`.

No gaps found.
