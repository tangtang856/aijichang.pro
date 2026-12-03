import fs from "node:fs";
import path from "node:path";

/**
 * Automated Bing Technical SEO Audit (scripts/audit-seo.ts)
 * Checks titles, descriptions, H1s, canonicals, robots, sitemap, and JSON-LD schema.
 * @param {string} rootDir
 */
export function runSeoAudit(rootDir = process.cwd()) {
  const DOMAIN = "https://aijichang.pro";
  const htmlFiles = collectHtmlFiles(rootDir);
  const issues = [];
  const titles = new Map();
  const descriptions = new Map();
  const indexableCanonicals = new Set();
  let schemaCount = 0;

  for (const rel of htmlFiles) {
    const content = fs.readFileSync(path.join(rootDir, rel), "utf8");

    const titleMatch = content.match(/<title>([\s\S]*?)<\/title>/i);
    if (!titleMatch || !titleMatch[1].trim()) {
      issues.push(`[MISSING TITLE] ${rel}`);
    } else {
      const t = titleMatch[1].trim();
      if (titles.has(t)) issues.push(`[DUPLICATE TITLE] "${t}" in ${rel} and ${titles.get(t)}`);
      titles.set(t, rel);
    }

    const descMatch = content.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
    if (!descMatch || !descMatch[1].trim()) {
      issues.push(`[MISSING DESCRIPTION] ${rel}`);
    } else {
      const d = descMatch[1].trim();
      if (descriptions.has(d)) issues.push(`[DUPLICATE DESCRIPTION] in ${rel} and ${descriptions.get(d)}`);
      descriptions.set(d, rel);
    }

    if (/^(airport|review)\/[^/]+\/index\.html$/.test(rel)) {
      const kwMatch = content.match(/<meta\s+name="keywords"\s+content="([^"]*)"/i);
      if (!kwMatch || !kwMatch[1].trim()) {
        issues.push(`[MISSING BRAND KEYWORDS TDK] ${rel}`);
      }
    }

    const h1Matches = content.match(/<h1[\s>]/gi) || [];
    if (h1Matches.length !== 1) {
      issues.push(`[H1 COUNT=${h1Matches.length}] ${rel}`);
    }

    const canonMatch = content.match(/<link\s+rel="canonical"\s+href="([^"]*)"/i);
    if (!canonMatch || !canonMatch[1].startsWith(`${DOMAIN}/`)) {
      issues.push(`[INVALID CANONICAL] ${rel} -> ${canonMatch ? canonMatch[1] : "MISSING"}`);
    } else if (/localhost|127\.0\.0\.1|pages\.dev/i.test(canonMatch[1])) {
      issues.push(`[DEV CANONICAL] ${rel} -> ${canonMatch[1]}`);
    }

    const robotsMatch = content.match(/<meta\s+name="robots"\s+content="([^"]*)"/i);
    if (!robotsMatch) {
      issues.push(`[MISSING ROBOTS META] ${rel}`);
    } else {
      const r = robotsMatch[1].toLowerCase();
      if (rel === "404.html" && !r.includes("noindex")) {
        issues.push(`[404 NOT NOINDEX] ${rel}`);
      }
      if (rel !== "404.html" && r.includes("noindex")) {
        issues.push(`[UNEXPECTED NOINDEX] ${rel}`);
      }
      if (!r.includes("noindex") && canonMatch) {
        indexableCanonicals.add(canonMatch[1]);
      }
    }

    const ldRegex = /<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi;
    let m;
    while ((m = ldRegex.exec(content)) !== null) {
      try {
        JSON.parse(m[1]);
        schemaCount += 1;
      } catch (err) {
        issues.push(`[INVALID JSON-LD] ${rel}: ${err.message}`);
      }
    }
  }

  // Sitemap validation
  const sitemapIndexPath = path.join(rootDir, "sitemap-index.xml");
  const sitemap0Path = path.join(rootDir, "sitemap-0.xml");
  if (!fs.existsSync(sitemapIndexPath) || !fs.existsSync(sitemap0Path)) {
    issues.push("[MISSING SITEMAP] sitemap-index.xml or sitemap-0.xml missing");
  } else {
    const s0 = fs.readFileSync(sitemap0Path, "utf8");
    const locs = [...s0.matchAll(/<loc>(.*?)<\/loc>/g)].map((x) => x[1].trim());
    const locSet = new Set(locs);
    if (locs.length !== locSet.size) issues.push("[SITEMAP DUPLICATE URLS]");
    for (const loc of locs) {
      if (!loc.startsWith(`${DOMAIN}/`)) issues.push(`[SITEMAP BAD DOMAIN] ${loc}`);
      if (loc.includes("404")) issues.push(`[SITEMAP INCLUDES 404] ${loc}`);
    }
    for (const c of indexableCanonicals) {
      if (!locSet.has(c)) issues.push(`[SITEMAP MISSING PAGE] ${c}`);
    }
  }

  // robots.txt check
  const robotsPath = path.join(rootDir, "robots.txt");
  if (!fs.existsSync(robotsPath)) {
    issues.push("[MISSING ROBOTS.TXT]");
  } else {
    const rtxt = fs.readFileSync(robotsPath, "utf8");
    if (!rtxt.includes(`Sitemap: ${DOMAIN}/sitemap-index.xml`)) {
      issues.push("[ROBOTS.TXT MISSING SITEMAP DECLARATION]");
    }
    if (/Disallow:\s*\/(css|js)/i.test(rtxt)) {
      issues.push("[ROBOTS.TXT BLOCKS CSS/JS]");
    }
  }

  return {
    passed: issues.length === 0,
    totalHtmlPages: htmlFiles.length,
    indexablePages: indexableCanonicals.size,
    schemaBlocksValidated: schemaCount,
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
