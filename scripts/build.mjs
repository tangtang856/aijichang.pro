import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DIST = path.join(ROOT, "dist");

const STATIC_ENTRIES = [
  "index.html",
  "404.html",
  "robots.txt",
  "sitemap-index.xml",
  "sitemap-0.xml",
  "8f4e2a9c7d1b6e3f5a0c4d8e2b7a9f1c.txt",
  "css",
  "js",
  "recommend",
  "ranking",
  "airport",
  "review",
  "compare",
  "guides",
  "blog",
  "glossary",
  "about",
  "contact",
  "editorial-policy",
  "privacy-policy",
  "disclaimer"
];

function copyRecursive(src, dest) {
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    fs.mkdirSync(dest, { recursive: true });
    for (const entry of fs.readdirSync(src)) {
      copyRecursive(path.join(src, entry), path.join(dest, entry));
    }
  } else {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(src, dest);
  }
}

function countFiles(dir) {
  let total = 0;
  let htmlCount = 0;
  for (const entry of fs.readdirSync(dir)) {
    const full = path.join(dir, entry);
    const st = fs.statSync(full);
    if (st.isDirectory()) {
      const sub = countFiles(full);
      total += sub.total;
      htmlCount += sub.htmlCount;
    } else {
      total += 1;
      if (entry.endsWith(".html")) htmlCount += 1;
    }
  }
  return { total, htmlCount };
}

fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });

for (const item of STATIC_ENTRIES) {
  const srcPath = path.join(ROOT, item);
  if (!fs.existsSync(srcPath)) {
    console.error(`[build] Missing required static entry: ${item}`);
    process.exit(1);
  }
  copyRecursive(srcPath, path.join(DIST, item));
}

const stats = countFiles(DIST);
console.log(`[build] Pure static build succeeded: ${stats.total} files (${stats.htmlCount} HTML pages) copied to dist/`);
