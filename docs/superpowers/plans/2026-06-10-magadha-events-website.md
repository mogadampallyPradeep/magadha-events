# Magadha Traditional Events Website — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build and deploy a free, mobile-first static brochure website for Magadha Traditional Events (Hyderabad catering & event services) whose primary call-to-action is Call/WhatsApp.

**Architecture:** A single `index.html` page with anchor-scroll sections, styled by one `css/style.css`, with a small `js/main.js` for mobile nav toggle and gallery lightbox. No framework, no build step. Source in GitHub repo `mogadampallyPradeep/magadha-events`; live hosting via Netlify connected to that repo.

**Tech Stack:** HTML5, CSS3 (custom properties, fl/grid, media queries), vanilla JavaScript, Google Fonts (Playfair Display + Poppins), Google Maps embed iframe.

**Verification note:** No unit-test runner exists for a static site. Each task is verified by opening `index.html` in a browser and confirming the described rendered behavior, plus checking that `tel:`/`wa.me`/anchor links resolve. Commit after each task.

---

## File Structure

```
magadha-events/
  index.html            # the entire page (all 7 sections + nav + floating bar)
  css/style.css         # theme variables, layout, responsive rules
  js/main.js            # mobile nav toggle, gallery lightbox, active-link on scroll
  images/               # hero + gallery stock placeholders (swappable)
  favicon.svg           # 🦚-themed favicon
  robots.txt
  sitemap.xml
  README.md             # how to edit content, swap images, deploy
  .gitignore            # already present (ignores .superpowers/)
```

Responsibilities:
- `index.html` — all content/markup. Sections in DOM order: header/nav, hero, about, services, menu, gallery, testimonials, contact, footer, floating contact bar.
- `css/style.css` — all styling. Organized: `:root` variables → base/reset → layout utilities → per-section blocks → responsive media queries.
- `js/main.js` — three independent functions: `initNavToggle()`, `initLightbox()`, `initScrollSpy()`. Called on `DOMContentLoaded`.

---

## Task 1: Project scaffold (HTML skeleton, CSS variables, fonts, README)

**Files:**
- Create: `index.html`
- Create: `css/style.css`
- Create: `js/main.js`
- Create: `README.md`

- [ ] **Step 1: Create `index.html` skeleton**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Magadha Traditional Events — Catering & Event Services in Hyderabad</title>
  <meta name="description" content="Magadha Traditional Events — authentic traditional catering and event services in Hyderabad. Weddings, functions, corporate events. Call +91 70137 91744." />
  <link rel="icon" href="favicon.svg" type="image/svg+xml" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;700&family=Poppins:wght@300;400;500;600&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="css/style.css" />
</head>
<body>
  <!-- header/nav (Task 2) -->
  <!-- hero (Task 2) -->
  <!-- about (Task 3) -->
  <!-- services (Task 4) -->
  <!-- menu (Task 5) -->
  <!-- gallery (Task 6) -->
  <!-- testimonials (Task 7) -->
  <!-- contact + footer (Task 8) -->
  <!-- floating contact bar (Task 2) -->
  <script src="js/main.js"></script>
</body>
</html>
```

- [ ] **Step 2: Create `css/style.css` with theme variables + reset**

```css
:root {
  --maroon-900: #5c0a1f;
  --maroon-700: #7a0e29;
  --maroon-500: #9b1530;
  --gold-500: #e8b94f;
  --gold-300: #f6d68a;
  --cream: #fbf3e0;
  --ink: #2a1a14;
  --muted: #6b5648;
  --white: #ffffff;
  --serif: "Playfair Display", Georgia, serif;
  --sans: "Poppins", system-ui, sans-serif;
  --max-width: 1100px;
  --radius: 8px;
}
* { margin: 0; padding: 0; box-sizing: border-box; }
html { scroll-behavior: smooth; scroll-padding-top: 72px; }
body { font-family: var(--sans); color: var(--ink); background: var(--cream); line-height: 1.6; }
h1, h2, h3 { font-family: var(--serif); line-height: 1.2; }
img { max-width: 100%; display: block; }
a { color: inherit; text-decoration: none; }
.container { max-width: var(--max-width); margin: 0 auto; padding: 0 20px; }
.section { padding: 72px 0; }
.section-title { text-align: center; font-size: 2rem; color: var(--maroon-900); margin-bottom: 8px; }
.section-subtitle { text-align: center; color: var(--muted); margin-bottom: 40px; }
.gold-divider { width: 80px; height: 3px; background: var(--gold-500); margin: 12px auto 0; border-radius: 2px; }
```

- [ ] **Step 3: Create `js/main.js` with init scaffold**

```javascript
document.addEventListener("DOMContentLoaded", () => {
  initNavToggle();
  initLightbox();
  initScrollSpy();
});

function initNavToggle() {} // Task 2
function initLightbox() {}  // Task 6
function initScrollSpy() {} // Task 2
```

- [ ] **Step 4: Create `README.md`**

```markdown
# Magadha Traditional Events — Website

Static brochure site (HTML/CSS/JS, no build step).

## Edit content
All text lives in `index.html`. Menu items, services, and testimonials are sample
content — edit them directly. Phone numbers and WhatsApp links are in the hero,
contact section, and floating bar.

## Swap images
Replace files in `images/` keeping the same filenames, or update the `src`/`href`
in `index.html`. Use ~1600px-wide JPGs for hero, ~800px for gallery.

## Run locally
Open `index.html` in a browser, or run `python -m http.server` and visit http://localhost:8000.

## Deploy (Netlify)
Connected to GitHub repo `mogadampallyPradeep/magadha-events`. Every push to `main`
auto-deploys. No build command; publish directory is the repo root.
```

- [ ] **Step 5: Verify**

Open `index.html` in a browser. Expected: blank cream-colored page, no console errors, Google Fonts load (check Network tab).

- [ ] **Step 6: Commit**

```bash
git add index.html css/style.css js/main.js README.md
git commit -m "feat: scaffold static site (skeleton, theme variables, fonts, readme)"
```

---

## Task 2: Header/nav, hero, and floating contact bar

**Files:**
- Modify: `index.html` (replace header/nav, hero, and floating-bar comments)
- Modify: `css/style.css` (append nav/hero/floating-bar styles)
- Modify: `js/main.js` (implement `initNavToggle` + `initScrollSpy`)

- [ ] **Step 1: Add header/nav markup** (replace `<!-- header/nav -->`)

```html
<header class="site-header" id="top">
  <div class="container nav">
    <a class="brand" href="#top"><span class="brand-mark">🦚</span>
      <span class="brand-text"><strong>MAGADHA</strong><small>TRADITIONAL EVENTS</small></span>
    </a>
    <button class="nav-toggle" aria-label="Open menu" aria-expanded="false">☰</button>
    <nav class="nav-links">
      <a href="#about">About</a>
      <a href="#services">Services</a>
      <a href="#menu">Menu</a>
      <a href="#gallery">Gallery</a>
      <a href="#contact">Contact</a>
      <a class="nav-cta" href="tel:+917013791744">📞 Call</a>
    </nav>
  </div>
</header>
```

- [ ] **Step 2: Add hero markup** (replace `<!-- hero -->`)

```html
<section class="hero" id="hero">
  <div class="hero-overlay"></div>
  <div class="container hero-content">
    <div class="hero-mark">🦚</div>
    <h1>Magadha Traditional Events</h1>
    <p class="hero-tagline">Authentic Taste &bull; Traditional Style &bull; Quality Service</p>
    <p class="hero-sub">Traditional catering &amp; event services in Hyderabad</p>
    <div class="hero-actions">
      <a class="btn btn-gold" href="tel:+917013791744">📞 Call Now</a>
      <a class="btn btn-wa" href="https://wa.me/917013791744?text=Hi%20Magadha%20Traditional%20Events%2C%20I%27d%20like%20to%20enquire%20about%20catering%20for%20my%20event." target="_blank" rel="noopener">💬 WhatsApp</a>
    </div>
  </div>
</section>
```

- [ ] **Step 3: Add floating contact bar markup** (replace `<!-- floating contact bar -->`)

```html
<div class="floating-bar">
  <a href="tel:+917013791744" class="fbar-call">📞 Call</a>
  <a href="https://wa.me/917013791744?text=Hi%20Magadha%20Traditional%20Events%2C%20I%27d%20like%20to%20enquire%20about%20my%20event." target="_blank" rel="noopener" class="fbar-wa">💬 WhatsApp</a>
</div>
```

- [ ] **Step 4: Append nav/hero/floating-bar CSS**

```css
.site-header { position: sticky; top: 0; z-index: 50; background: var(--maroon-900); box-shadow: 0 2px 8px rgba(0,0,0,.25); }
.nav { display: flex; align-items: center; justify-content: space-between; height: 64px; }
.brand { display: flex; align-items: center; gap: 10px; color: var(--gold-300); }
.brand-mark { font-size: 1.6rem; }
.brand-text { display: flex; flex-direction: column; line-height: 1; }
.brand-text strong { font-family: var(--serif); letter-spacing: 1px; }
.brand-text small { font-size: .6rem; letter-spacing: 3px; color: var(--gold-500); }
.nav-links { display: flex; align-items: center; gap: 22px; }
.nav-links a { color: var(--cream); font-size: .92rem; }
.nav-links a:hover { color: var(--gold-300); }
.nav-cta { background: var(--gold-500); color: var(--maroon-900) !important; padding: 7px 14px; border-radius: var(--radius); font-weight: 600; }
.nav-toggle { display: none; background: none; border: none; color: var(--gold-300); font-size: 1.5rem; cursor: pointer; }

.hero { position: relative; min-height: 88vh; display: flex; align-items: center;
  background: linear-gradient(135deg,#5c0a1f 0%,#7a0e29 60%,#9b1530 100%),
    url("../images/hero.jpg"); background-size: cover; background-position: center; background-blend-mode: multiply; }
.hero-overlay { position: absolute; inset: 0; background: rgba(40,5,15,.35); }
.hero-content { position: relative; text-align: center; color: var(--cream); }
.hero-mark { font-size: 3rem; }
.hero h1 { font-size: clamp(2.2rem, 6vw, 4rem); color: var(--gold-300); }
.hero-tagline { color: var(--gold-500); letter-spacing: 1px; margin-top: 6px; font-size: 1.05rem; }
.hero-sub { margin-top: 8px; color: var(--cream); opacity: .9; }
.hero-actions { margin-top: 28px; display: flex; gap: 14px; justify-content: center; flex-wrap: wrap; }
.btn { display: inline-block; padding: 13px 26px; border-radius: var(--radius); font-weight: 600; font-size: 1rem; }
.btn-gold { background: var(--gold-500); color: var(--maroon-900); }
.btn-gold:hover { background: var(--gold-300); }
.btn-wa { background: #25d366; color: #07321b; }
.btn-wa:hover { background: #2ee575; }

.floating-bar { position: fixed; bottom: 0; left: 0; right: 0; z-index: 60; display: none;
  grid-template-columns: 1fr 1fr; }
.floating-bar a { text-align: center; padding: 14px; font-weight: 600; color: #fff; }
.fbar-call { background: var(--maroon-700); }
.fbar-wa { background: #25d366; color: #07321b; }

@media (max-width: 760px) {
  .nav-links { position: absolute; top: 64px; left: 0; right: 0; background: var(--maroon-900);
    flex-direction: column; gap: 0; padding: 8px 0; display: none; }
  .nav-links.open { display: flex; }
  .nav-links a { padding: 12px 20px; width: 100%; }
  .nav-toggle { display: block; }
  .floating-bar { display: grid; }
  body { padding-bottom: 52px; } /* room for floating bar */
}
```

- [ ] **Step 5: Implement `initNavToggle` and `initScrollSpy` in `js/main.js`**

```javascript
function initNavToggle() {
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  if (!toggle || !links) return;
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  links.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      links.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    })
  );
}

function initScrollSpy() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-links a[href^='#']");
  if (!sections.length || !navLinks.length) return;
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navLinks.forEach((l) =>
            l.classList.toggle("active", l.getAttribute("href") === "#" + id)
          );
        }
      });
    },
    { rootMargin: "-50% 0px -50% 0px" }
  );
  sections.forEach((s) => observer.observe(s));
}
```

Add to CSS: `.nav-links a.active { color: var(--gold-300); }`

- [ ] **Step 6: Verify**

Open in browser. Expected: maroon sticky header with 🦚 brand; full-height maroon gradient hero with title, tagline, and two buttons. Click **Call Now** → browser offers `tel:` action. Resize below 760px → hamburger appears, nav collapses, bottom floating Call/WhatsApp bar shows. Click hamburger → menu opens/closes.

- [ ] **Step 7: Commit**

```bash
git add index.html css/style.css js/main.js
git commit -m "feat: add sticky nav, hero, and floating contact bar"
```

---

## Task 3: About section

**Files:**
- Modify: `index.html` (replace `<!-- about -->`)
- Modify: `css/style.css` (append about styles)

- [ ] **Step 1: Add about markup**

```html
<section class="section about" id="about">
  <div class="container">
    <h2 class="section-title">About Us</h2>
    <div class="gold-divider"></div>
    <p class="section-subtitle">A tradition of taste, served with care</p>
    <div class="about-grid">
      <div class="about-text">
        <p>Magadha Traditional Events brings authentic, home-style traditional cuisine and
        full event services to families across Hyderabad. Led by <strong>Jagdeep R</strong>,
        our team has built its name on one simple promise: food that tastes like it was made
        at home, served with the warmth and discipline of true hospitality.</p>
        <p>From intimate house functions and pujas to grand weddings and corporate gatherings,
        we handle the catering, presentation, and service so you can be a guest at your own
        celebration. Every menu is customised to your taste, your traditions, and your budget.</p>
        <ul class="about-points">
          <li>🍲 Authentic traditional recipes</li>
          <li>👨‍🍳 Experienced kitchen &amp; service team</li>
          <li>🎯 Menus customised per event</li>
          <li>🤝 Reliable, on-time service</li>
        </ul>
      </div>
      <div class="about-card">
        <div class="about-card-inner">
          <span class="about-card-mark">🦚</span>
          <p class="about-quote">"Authentic Taste, Traditional Style, Quality Service."</p>
          <p class="about-by">— Jagdeep R, Magadha Traditional Events</p>
        </div>
      </div>
    </div>
  </div>
</section>
```

- [ ] **Step 2: Append about CSS**

```css
.about-grid { display: grid; grid-template-columns: 1.4fr 1fr; gap: 40px; align-items: center; }
.about-text p { margin-bottom: 16px; }
.about-points { list-style: none; display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 12px; }
.about-points li { background: var(--white); padding: 12px 14px; border-radius: var(--radius); border-left: 3px solid var(--gold-500); font-size: .95rem; }
.about-card { background: linear-gradient(135deg,var(--maroon-900),var(--maroon-500)); border-radius: 12px; padding: 36px 28px; color: var(--cream); text-align: center; }
.about-card-mark { font-size: 2.4rem; }
.about-quote { font-family: var(--serif); font-size: 1.3rem; color: var(--gold-300); margin: 16px 0; }
.about-by { color: var(--gold-500); font-size: .9rem; }
@media (max-width: 760px) {
  .about-grid { grid-template-columns: 1fr; gap: 24px; }
  .about-points { grid-template-columns: 1fr; }
}
```

- [ ] **Step 3: Verify**

Open in browser, click **About** in nav → smooth-scrolls to a two-column section (text + maroon quote card). On mobile width, columns stack.

- [ ] **Step 4: Commit**

```bash
git add index.html css/style.css
git commit -m "feat: add About section"
```

---

## Task 4: Services section

**Files:**
- Modify: `index.html` (replace `<!-- services -->`)
- Modify: `css/style.css` (append services styles)

- [ ] **Step 1: Add services markup**

```html
<section class="section services" id="services">
  <div class="container">
    <h2 class="section-title">Our Services</h2>
    <div class="gold-divider"></div>
    <p class="section-subtitle">Catering and event services for every occasion</p>
    <div class="card-grid">
      <article class="svc-card"><div class="svc-icon">💍</div><h3>Weddings</h3><p>Complete wedding catering with traditional multi-course menus, live counters, and full service staff.</p></article>
      <article class="svc-card"><div class="svc-icon">💐</div><h3>Engagements &amp; Receptions</h3><p>Elegant spreads and presentation for engagements, receptions, and betrothal functions.</p></article>
      <article class="svc-card"><div class="svc-icon">🎂</div><h3>Birthdays</h3><p>Crowd-pleasing menus for birthday parties — from kids' favourites to grand family feasts.</p></article>
      <article class="svc-card"><div class="svc-icon">🪔</div><h3>House Functions &amp; Pujas</h3><p>Satvik and traditional menus for housewarmings, pujas, naming ceremonies, and family rituals.</p></article>
      <article class="svc-card"><div class="svc-icon">🏢</div><h3>Corporate Events</h3><p>Reliable, on-time catering for office events, conferences, and team celebrations.</p></article>
      <article class="svc-card"><div class="svc-icon">🎉</div><h3>Festivals &amp; Get-togethers</h3><p>Seasonal festival catering and large get-togethers with authentic regional specialities.</p></article>
    </div>
  </div>
</section>
```

- [ ] **Step 2: Append services CSS**

```css
.services { background: #fff7ea; }
.card-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px; }
.svc-card { background: var(--white); border-radius: 12px; padding: 28px 22px; text-align: center;
  border-top: 4px solid var(--gold-500); box-shadow: 0 4px 14px rgba(92,10,31,.06); transition: transform .15s, box-shadow .15s; }
.svc-card:hover { transform: translateY(-4px); box-shadow: 0 10px 24px rgba(92,10,31,.12); }
.svc-icon { font-size: 2.2rem; }
.svc-card h3 { color: var(--maroon-900); margin: 12px 0 8px; font-size: 1.2rem; }
.svc-card p { color: var(--muted); font-size: .95rem; }
@media (max-width: 900px) { .card-grid { grid-template-columns: 1fr 1fr; } }
@media (max-width: 560px) { .card-grid { grid-template-columns: 1fr; } }
```

- [ ] **Step 3: Verify**

Open in browser, click **Services** → 6 cards in a responsive grid (3 cols desktop, 2 tablet, 1 mobile). Hover lifts a card.

- [ ] **Step 4: Commit**

```bash
git add index.html css/style.css
git commit -m "feat: add Services section"
```

---

## Task 5: Menu / Cuisine section

**Files:**
- Modify: `index.html` (replace `<!-- menu -->`)
- Modify: `css/style.css` (append menu styles)

- [ ] **Step 1: Add menu markup**

```html
<section class="section menu" id="menu">
  <div class="container">
    <h2 class="section-title">Menu &amp; Cuisine</h2>
    <div class="gold-divider"></div>
    <p class="section-subtitle">Sample menu — every menu is fully customised to your event</p>
    <div class="menu-grid">
      <div class="menu-cat"><h3>South Indian</h3><ul><li>Idli, Vada &amp; Sambar</li><li>Pongal &amp; Upma</li><li>Veg Biryani &amp; Pulihora</li><li>Andhra Thali (Pappu, Avakaya, Rasam)</li><li>Curd Rice &amp; Pickles</li></ul></div>
      <div class="menu-cat"><h3>North Indian</h3><ul><li>Paneer Butter Masala</li><li>Dal Makhani &amp; Chole</li><li>Veg Pulao &amp; Jeera Rice</li><li>Naan, Roti &amp; Kulcha</li><li>Mixed Veg Curry</li></ul></div>
      <div class="menu-cat"><h3>Tiffins &amp; Breakfast</h3><ul><li>Dosa (Plain / Masala)</li><li>Poori &amp; Aloo Kurma</li><li>Mysore Bonda</li><li>Mini Tiffin Combos</li><li>Filter Coffee &amp; Tea</li></ul></div>
      <div class="menu-cat"><h3>Sweets &amp; Desserts</h3><ul><li>Bobbatlu / Puran Poli</li><li>Double Ka Meetha</li><li>Gulab Jamun &amp; Jangri</li><li>Semiya Payasam</li><li>Seasonal Halwa</li></ul></div>
      <div class="menu-cat"><h3>Live Counters</h3><ul><li>Chaat &amp; Pani Puri</li><li>Dosa &amp; Pesarattu Counter</li><li>Hot Jalebi Counter</li><li>Fresh Juice &amp; Mocktails</li><li>Ice Cream Counter</li></ul></div>
      <div class="menu-cat menu-note-card"><h3>Custom Menus</h3><p>Vegetarian, satvik, regional, and special-diet menus available. Tell us your event, guest count, and preferences — we'll craft a menu to match.</p><a class="btn btn-gold menu-cta" href="https://wa.me/917013791744?text=Hi%2C%20I%27d%20like%20a%20custom%20menu%20quote%20for%20my%20event." target="_blank" rel="noopener">Get a custom menu</a></div>
    </div>
  </div>
</section>
```

- [ ] **Step 2: Append menu CSS**

```css
.menu-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px; }
.menu-cat { background: var(--white); border-radius: 12px; padding: 24px; box-shadow: 0 4px 14px rgba(92,10,31,.06); }
.menu-cat h3 { color: var(--maroon-900); border-bottom: 2px solid var(--gold-500); padding-bottom: 8px; margin-bottom: 12px; font-size: 1.15rem; }
.menu-cat ul { list-style: none; }
.menu-cat li { padding: 6px 0; border-bottom: 1px dashed #eadfc8; color: var(--ink); font-size: .95rem; }
.menu-cat li:last-child { border-bottom: none; }
.menu-note-card { background: linear-gradient(135deg,var(--maroon-900),var(--maroon-500)); color: var(--cream); }
.menu-note-card h3 { color: var(--gold-300); border-color: var(--gold-500); }
.menu-note-card p { font-size: .95rem; margin-bottom: 16px; }
.menu-cta { font-size: .9rem; padding: 10px 18px; }
@media (max-width: 900px) { .menu-grid { grid-template-columns: 1fr 1fr; } }
@media (max-width: 560px) { .menu-grid { grid-template-columns: 1fr; } }
```

- [ ] **Step 3: Verify**

Open in browser, click **Menu** → 6 cards (5 cuisine categories + 1 maroon "custom menu" CTA card). The CTA opens WhatsApp with a pre-filled message. Grid is responsive.

- [ ] **Step 4: Commit**

```bash
git add index.html css/style.css
git commit -m "feat: add Menu/Cuisine section"
```

---

## Task 6: Gallery section + lightbox

**Files:**
- Modify: `index.html` (replace `<!-- gallery -->`)
- Modify: `css/style.css` (append gallery + lightbox styles)
- Modify: `js/main.js` (implement `initLightbox`)

- [ ] **Step 1: Add gallery markup** (image files added in Task 9; `src` paths set now)

```html
<section class="section gallery" id="gallery">
  <div class="container">
    <h2 class="section-title">Gallery</h2>
    <div class="gold-divider"></div>
    <p class="section-subtitle">A taste of our events and spreads</p>
    <div class="gallery-grid">
      <button class="gallery-item"><img src="images/gallery-1.jpg" alt="Traditional South Indian feast on banana leaf" loading="lazy" /></button>
      <button class="gallery-item"><img src="images/gallery-2.jpg" alt="Wedding catering buffet spread" loading="lazy" /></button>
      <button class="gallery-item"><img src="images/gallery-3.jpg" alt="Live chaat counter at an event" loading="lazy" /></button>
      <button class="gallery-item"><img src="images/gallery-4.jpg" alt="Assorted Indian sweets platter" loading="lazy" /></button>
      <button class="gallery-item"><img src="images/gallery-5.jpg" alt="Decorated event dining setup" loading="lazy" /></button>
      <button class="gallery-item"><img src="images/gallery-6.jpg" alt="Biryani served at a function" loading="lazy" /></button>
    </div>
  </div>
</section>
<div class="lightbox" id="lightbox" hidden>
  <button class="lightbox-close" aria-label="Close">&times;</button>
  <img class="lightbox-img" src="" alt="" />
</div>
```

- [ ] **Step 2: Append gallery + lightbox CSS**

```css
.gallery-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
.gallery-item { padding: 0; border: none; background: none; cursor: pointer; border-radius: 10px; overflow: hidden; aspect-ratio: 4 / 3; }
.gallery-item img { width: 100%; height: 100%; object-fit: cover; transition: transform .25s; }
.gallery-item:hover img { transform: scale(1.06); }
.lightbox { position: fixed; inset: 0; z-index: 100; background: rgba(20,2,8,.92);
  display: flex; align-items: center; justify-content: center; padding: 24px; }
.lightbox[hidden] { display: none; }
.lightbox-img { max-width: 92vw; max-height: 88vh; border-radius: 8px; }
.lightbox-close { position: absolute; top: 18px; right: 24px; background: none; border: none;
  color: var(--cream); font-size: 2.4rem; cursor: pointer; line-height: 1; }
@media (max-width: 700px) { .gallery-grid { grid-template-columns: 1fr 1fr; } }
```

- [ ] **Step 3: Implement `initLightbox` in `js/main.js`**

```javascript
function initLightbox() {
  const lightbox = document.getElementById("lightbox");
  if (!lightbox) return;
  const lbImg = lightbox.querySelector(".lightbox-img");
  const closeBtn = lightbox.querySelector(".lightbox-close");
  const open = (src, alt) => { lbImg.src = src; lbImg.alt = alt; lightbox.hidden = false; };
  const close = () => { lightbox.hidden = true; lbImg.src = ""; };
  document.querySelectorAll(".gallery-item img").forEach((img) =>
    img.addEventListener("click", () => open(img.src, img.alt))
  );
  closeBtn.addEventListener("click", close);
  lightbox.addEventListener("click", (e) => { if (e.target === lightbox) close(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !lightbox.hidden) close(); });
}
```

- [ ] **Step 4: Verify**

(Images may 404 until Task 9 — broken-image boxes are fine for now.) Click **Gallery** → 3-col grid of image tiles. Clicking a tile opens a dark full-screen lightbox; clicking the ✕, the backdrop, or pressing Escape closes it.

- [ ] **Step 5: Commit**

```bash
git add index.html css/style.css js/main.js
git commit -m "feat: add Gallery section with lightbox"
```

---

## Task 7: Testimonials section

**Files:**
- Modify: `index.html` (replace `<!-- testimonials -->`)
- Modify: `css/style.css` (append testimonials styles)

- [ ] **Step 1: Add testimonials markup**

```html
<section class="section testimonials" id="testimonials">
  <div class="container">
    <h2 class="section-title">What Our Clients Say</h2>
    <div class="gold-divider"></div>
    <p class="section-subtitle">Trusted for celebrations across Hyderabad</p>
    <div class="card-grid">
      <blockquote class="tcard"><p>"The food at our daughter's wedding was outstanding — guests are still talking about the Andhra thali and the live chaat counter. Service was prompt and professional."</p><footer><strong>Sridevi &amp; Family</strong><span>Wedding, Jubilee Hills</span></footer></blockquote>
      <blockquote class="tcard"><p>"We booked Magadha for our housewarming puja. Authentic satvik menu, served warm and on time. Jagdeep garu personally ensured everything was perfect."</p><footer><strong>Ramesh K.</strong><span>House Function, Kukatpally</span></footer></blockquote>
      <blockquote class="tcard"><p>"Catered our office annual day for 200 people without a single hiccup. Tasty, hygienic, and very reasonably priced. Highly recommended for corporate events."</p><footer><strong>Priya Menon</strong><span>Corporate Event, Madhapur</span></footer></blockquote>
    </div>
  </div>
</section>
```

- [ ] **Step 2: Append testimonials CSS**

```css
.testimonials { background: #fff7ea; }
.tcard { background: var(--white); border-radius: 12px; padding: 26px; box-shadow: 0 4px 14px rgba(92,10,31,.06); position: relative; }
.tcard::before { content: "\201C"; font-family: var(--serif); font-size: 3rem; color: var(--gold-500); line-height: 1; }
.tcard p { color: var(--ink); font-style: italic; margin: 4px 0 16px; }
.tcard footer strong { display: block; color: var(--maroon-900); }
.tcard footer span { color: var(--muted); font-size: .88rem; }
```

- [ ] **Step 3: Verify**

Open in browser → 3 testimonial cards with a decorative gold quote mark, responsive (reuses `.card-grid`).

- [ ] **Step 4: Commit**

```bash
git add index.html css/style.css
git commit -m "feat: add Testimonials section"
```

---

## Task 8: Contact section, map, and footer

**Files:**
- Modify: `index.html` (replace `<!-- contact + footer -->`)
- Modify: `css/style.css` (append contact/footer styles)

- [ ] **Step 1: Add contact + footer markup**

```html
<section class="section contact" id="contact">
  <div class="container">
    <h2 class="section-title">Contact Us</h2>
    <div class="gold-divider"></div>
    <p class="section-subtitle">Call or message us to plan your event</p>
    <div class="contact-grid">
      <div class="contact-info">
        <div class="contact-row"><span class="ci-label">Contact Person</span><span>Jagdeep R</span></div>
        <div class="contact-row"><span class="ci-label">Phone</span>
          <span><a href="tel:+917013791744">+91 70137 91744</a> &nbsp;/&nbsp; <a href="tel:+919966697643">+91 99666 97643</a></span></div>
        <div class="contact-row"><span class="ci-label">WhatsApp</span>
          <span><a href="https://wa.me/917013791744?text=Hi%2C%20I%27d%20like%20to%20enquire%20about%20catering." target="_blank" rel="noopener">Message us on WhatsApp</a></span></div>
        <div class="contact-row"><span class="ci-label">Office</span>
          <span>313 - Tirumala Apartments, Yusufguda Checkpost,<br />Jubilee Hills, Hyderabad, Telangana – 500045</span></div>
        <div class="contact-row"><span class="ci-label">Service Area</span><span>Hyderabad &amp; surrounding areas</span></div>
        <div class="contact-actions">
          <a class="btn btn-gold" href="tel:+917013791744">📞 Call Now</a>
          <a class="btn btn-wa" href="https://wa.me/917013791744?text=Hi%2C%20I%27d%20like%20to%20enquire%20about%20catering." target="_blank" rel="noopener">💬 WhatsApp</a>
        </div>
      </div>
      <div class="contact-map">
        <iframe
          title="Magadha Traditional Events office location"
          src="https://www.google.com/maps?q=Tirumala%20Apartments%2C%20Yusufguda%20Checkpost%2C%20Jubilee%20Hills%2C%20Hyderabad%2C%20Telangana%20500045&output=embed"
          loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
      </div>
    </div>
  </div>
</section>
<footer class="site-footer">
  <div class="container">
    <p>🦚 <strong>Magadha Traditional Events</strong> — Traditional Catering &amp; Event Services</p>
    <p class="footer-sub">Authentic Taste &bull; Traditional Style &bull; Quality Service</p>
    <p class="footer-copy">&copy; 2026 Magadha Traditional Events. All rights reserved.</p>
  </div>
</footer>
```

- [ ] **Step 2: Append contact + footer CSS**

```css
.contact-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 32px; }
.contact-row { display: flex; flex-direction: column; padding: 12px 0; border-bottom: 1px dashed #eadfc8; }
.ci-label { font-size: .75rem; text-transform: uppercase; letter-spacing: 1px; color: var(--gold-500); margin-bottom: 2px; }
.contact-info a { color: var(--maroon-700); font-weight: 500; }
.contact-actions { display: flex; gap: 12px; margin-top: 20px; flex-wrap: wrap; }
.contact-map iframe { width: 100%; height: 100%; min-height: 320px; border: 0; border-radius: 12px; }
.site-footer { background: var(--maroon-900); color: var(--cream); text-align: center; padding: 32px 0; }
.site-footer strong { color: var(--gold-300); }
.footer-sub { color: var(--gold-500); font-size: .9rem; margin-top: 4px; }
.footer-copy { opacity: .7; font-size: .82rem; margin-top: 10px; }
@media (max-width: 760px) { .contact-grid { grid-template-columns: 1fr; } }
```

- [ ] **Step 3: Verify**

Open in browser, click **Contact** → two-column section: contact details (phone links work via `tel:`) + an embedded Google Map showing the Jubilee Hills location. Footer shows below. On mobile, columns stack.

- [ ] **Step 4: Commit**

```bash
git add index.html css/style.css
git commit -m "feat: add Contact section with map and footer"
```

---

## Task 9: Images, favicon, SEO assets

**Files:**
- Create: `images/hero.jpg`, `images/gallery-1.jpg` … `images/gallery-6.jpg`
- Create: `favicon.svg`
- Create: `robots.txt`
- Create: `sitemap.xml`
- Modify: `index.html` (add Open Graph/Twitter meta in `<head>`)

- [ ] **Step 1: Add free stock images**

Download royalty-free Indian food/event images (Unsplash/Pexels license — free for commercial use, no attribution required) and save with the exact filenames above. Target sizes: `hero.jpg` ~1600px wide; `gallery-*.jpg` ~800px wide. Suggested Unsplash search terms: "indian thali", "indian wedding food", "biryani", "indian sweets", "buffet catering", "chaat".

If downloading is not possible in the execution environment, create placeholder JPGs and note in `README.md` that images must be swapped before launch. Either way the page must not have broken layout — confirm `object-fit: cover` keeps tiles uniform.

- [ ] **Step 2: Create `favicon.svg`**

```html
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="12" fill="#5c0a1f"/>
  <text x="32" y="44" font-size="36" text-anchor="middle" fill="#e8b94f" font-family="Georgia, serif">M</text>
</svg>
```

- [ ] **Step 3: Add Open Graph / Twitter meta** (in `<head>`, after the description meta)

```html
<meta property="og:type" content="website" />
<meta property="og:title" content="Magadha Traditional Events — Catering & Event Services, Hyderabad" />
<meta property="og:description" content="Authentic traditional catering and event services in Hyderabad. Weddings, functions, corporate events. Call +91 70137 91744." />
<meta property="og:image" content="images/hero.jpg" />
<meta name="twitter:card" content="summary_large_image" />
```

- [ ] **Step 4: Create `robots.txt`**

```
User-agent: *
Allow: /
Sitemap: https://magadha-events.netlify.app/sitemap.xml
```

- [ ] **Step 5: Create `sitemap.xml`**

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://magadha-events.netlify.app/</loc>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
```

- [ ] **Step 6: Verify**

Open in browser → hero shows a real background image, gallery tiles show photos, favicon shows in the tab. No broken-image icons. View page source → OG tags present in `<head>`.

- [ ] **Step 7: Commit**

```bash
git add images/ favicon.svg robots.txt sitemap.xml index.html
git commit -m "feat: add images, favicon, and SEO assets (OG, robots, sitemap)"
```

---

## Task 10: Publish to GitHub + Netlify

**Files:** none (deployment).

- [ ] **Step 1: Add the GitHub remote**

```bash
git remote add origin https://github.com/mogadampallyPradeep/magadha-events.git
git remote -v
```

- [ ] **Step 2: Push to GitHub**

```bash
git push -u origin main
```

Expected: all commits appear at https://github.com/mogadampallyPradeep/magadha-events.
(If the push prompts for credentials, the user authenticates with their GitHub username + a Personal Access Token, or via the OS git credential manager.)

- [ ] **Step 3: Connect Netlify (user action, document in README)**

In Netlify: **Add new site → Import an existing project → GitHub → select `magadha-events`**.
- Build command: *(leave empty)*
- Publish directory: `/` (repo root)
- Deploy. Netlify assigns a `https://<name>.netlify.app` URL (renameable under Site settings → Domain).

- [ ] **Step 4: Verify**

Visit the Netlify URL on desktop and phone. Confirm: hero + buttons, all sections scroll, Call opens dialer on phone, WhatsApp opens chat with pre-filled text, map loads, gallery lightbox works.

- [ ] **Step 5: Final commit (if README updated with live URL)**

```bash
git add README.md
git commit -m "docs: add live Netlify URL to README"
git push
```

---

## Self-Review

**Spec coverage:**
- Goal/audience, Call/WhatsApp CTA → Tasks 2, 8, floating bar ✓
- Tech approach (plain HTML/CSS/JS) → Task 1 ✓
- Deployment (GitHub + Netlify) → Task 10 ✓
- All 7 sections (hero, about, services, menu, gallery, testimonials, contact) → Tasks 2–8 ✓
- Visual design (maroon/gold theme, serif/sans fonts, dividers) → Tasks 1–8 ✓
- Contact behavior (tel/wa.me/map) → Tasks 2, 8 ✓
- Performance/SEO/accessibility (lazy img, OG, robots, sitemap, alt text, keyboard lightbox) → Tasks 6, 9 ✓
- Language English with tagline → Task 2 ✓
- Out of scope items respected (no backend/form/CMS) ✓

**Placeholder scan:** No "TBD"/"TODO" in steps; all code blocks complete. Images step has an explicit fallback path rather than a vague placeholder.

**Type/name consistency:** JS functions `initNavToggle`/`initLightbox`/`initScrollSpy` declared in Task 1, implemented in Tasks 2 & 6 with matching names. CSS classes (`.card-grid`, `.btn`, `.btn-gold`, `.btn-wa`) defined in Tasks 2/4 and reused consistently in later tasks. Filenames (`gallery-1.jpg`…`gallery-6.jpg`) match between Tasks 6 and 9.

No gaps found.
