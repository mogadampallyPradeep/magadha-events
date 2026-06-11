document.addEventListener("DOMContentLoaded", () => {
  initNavToggle();
  initGallery();
  initLightbox();
  initScrollSpy();
});

// Populate the gallery from gallery/manifest.json (photos dropped into the gallery/
// folder, listed by generate-gallery.js at deploy time). If the manifest is empty or
// can't be loaded (e.g. opened via file://), the built-in tiles in index.html remain.
function initGallery() {
  const grid = document.querySelector(".gallery-grid");
  if (!grid) return;
  fetch("gallery/manifest.json", { cache: "no-store" })
    .then((res) => (res.ok ? res.json() : []))
    .then((files) => {
      if (!Array.isArray(files) || files.length === 0) return; // keep fallback tiles
      grid.replaceChildren(
        ...files.map((name) => {
          const btn = document.createElement("button");
          btn.className = "gallery-item";
          const img = document.createElement("img");
          img.src = "gallery/" + name;
          img.alt = altFromFilename(name);
          img.loading = "lazy";
          btn.appendChild(img);
          return btn;
        })
      );
    })
    .catch(() => {}); // keep fallback tiles on any error
}

// Turn a filename into a readable caption: "01-mandap-decor.jpg" -> "Mandap decor".
function altFromFilename(name) {
  const base = name
    .replace(/\.[^.]+$/, "")
    .replace(/^[0-9]+[-_\s]*/, "")
    .replace(/[-_]+/g, " ")
    .trim();
  return base ? base.charAt(0).toUpperCase() + base.slice(1) : "Event photo";
}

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

function initLightbox() {
  const lightbox = document.getElementById("lightbox");
  if (!lightbox) return;
  const lbImg = lightbox.querySelector(".lightbox-img");
  const closeBtn = lightbox.querySelector(".lightbox-close");
  const open = (src, alt) => { lbImg.src = src; lbImg.alt = alt; lightbox.hidden = false; };
  const close = () => { lightbox.hidden = true; lbImg.src = ""; };
  // Delegated so it also covers tiles rendered dynamically from the gallery manifest.
  document.addEventListener("click", (e) => {
    const item = e.target.closest(".gallery-item");
    if (!item) return;
    const img = item.querySelector("img");
    if (img) open(img.src, img.alt);
  });
  closeBtn.addEventListener("click", close);
  lightbox.addEventListener("click", (e) => { if (e.target === lightbox) close(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !lightbox.hidden) close(); });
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
