import fs from "node:fs";
import path from "node:path";

/**
 * Automated Relative Path, Asset & Internal Link Checker (scripts/check-links.ts)
 * Enforces strict relative paths (no leading "/" for file:// compatibility) and zero broken/orphan links.
 * @param {string} rootDir
 */
export function runLinkCheck(rootDir = process.cwd()) {
  const htmlFiles = collectHtmlFiles(rootDir);
  const issues = [];
  const incomingCounts = new Map();
  for (const f of htmlFiles) incomingCounts.set(f, 0);

  let totalCheckedLinks = 0;

  for (const rel of htmlFiles) {
    const htmlDir = path.dirname(path.join(rootDir, rel));
    const content = fs.readFileSync(path.join(rootDir, rel), "utf8");

    // Strip JSON-LD scripts before checking HTML attributes
    const stripped = content.replace(/<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/gi, "");

    // Check href and src on tags (excluding <link rel="canonical"> which requires absolute https:// URL)
    const attrRegex = /<(?!link[^>]*rel="canonical")[^>]*?\s(?:href|src)="([^"]+)"/gi;
    let m;
    while ((m = attrRegex.exec(stripped)) !== null) {
      const rawUrl = m[1].trim();
      if (!rawUrl || rawUrl.startsWith("#") || rawUrl.startsWith("mailto:") || rawUrl.startsWith("tel:") || rawUrl.startsWith("data:")) continue;
      if (rawUrl.startsWith("http://") || rawUrl.startsWith("https://")) continue;

      totalCheckedLinks += 1;

      if (rawUrl.startsWith("/")) {
        issues.push(`[ROOT-ABSOLUTE PATH FORBIDDEN] ${rel} -> "${rawUrl}"`);
        continue;
      }

      const cleanTarget = rawUrl.split("#")[0].split("?")[0];
      if (!cleanTarget) continue;

      const resolved = path.resolve(htmlDir, cleanTarget);
      if (!fs.existsSync(resolved) || fs.statSync(resolved).isDirectory()) {
        issues.push(`[BROKEN RELATIVE LINK] ${rel} -> "${rawUrl}" (resolved: ${resolved})`);
        continue;
      }

      const targetRel = path.relative(rootDir, resolved).replace(/\\/g, "/");
      if (incomingCounts.has(targetRel) && targetRel !== rel) {
        incomingCounts.set(targetRel, incomingCounts.get(targetRel) + 1);
      }
    }
  }

  // Check orphan pages (exclude index.html and 404.html)
  const orphans = [];
  for (const [page, count] of incomingCounts.entries()) {
    if (page === "index.html" || page === "404.html") continue;
    if (count === 0) {
      orphans.push(page);
      issues.push(`[ORPHAN PAGE] ${page} has 0 incoming internal links`);
    }
  }

  return {
    passed: issues.length === 0,
    totalHtmlPages: htmlFiles.length,
    totalCheckedLinks,
    orphanPages: orphans,
    issues
  };
}

function collectHtmlFiles(rootDir, relDir = "") {
  const skip = new Set(["dist", "node_modules", ".git", "docs", "scripts", "src"]);
  const out = [];
  const full = path.join(rootDir, relDir);
  for (const entry of fs.readdirSync(full)) {
    if (!relDir && skip.has(entry)) continue;
    const entryRel = relDir ? `${relDir}/${entry}` : entry;
    const st = fs.statSync(path.join(rootDir, entryRel));
    if (st.isDirectory()) out.push(...collectHtmlFiles(rootDir, entryRel));
    else if (entry.endsWith(".html")) out.push(entryRel);
  }
  return out.sort();
}
