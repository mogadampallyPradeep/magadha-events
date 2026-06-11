// Scans the gallery/ folder for image files and writes gallery/manifest.json,
// a sorted list of filenames the gallery renders. Runs at deploy time on Netlify
// (build command: `node generate-gallery.js`) and can be run locally for preview.
// No dependencies — plain Node.

const fs = require("fs");
const path = require("path");

const galleryDir = path.join(__dirname, "gallery");
const imageExts = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif", ".avif"]);

let files = [];
try {
  files = fs
    .readdirSync(galleryDir)
    .filter((name) => imageExts.has(path.extname(name).toLowerCase()))
    // Natural sort so 2.jpg comes before 10.jpg; controls display order via filename.
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" }));
} catch (err) {
  // gallery/ missing — leave the list empty; the site falls back to its built-in tiles.
  console.warn(`generate-gallery: could not read ${galleryDir} (${err.code}); writing empty manifest`);
}

const manifestPath = path.join(galleryDir, "manifest.json");
fs.mkdirSync(galleryDir, { recursive: true });
fs.writeFileSync(manifestPath, JSON.stringify(files, null, 2) + "\n");
console.log(`generate-gallery: wrote ${files.length} image(s) to gallery/manifest.json`);
