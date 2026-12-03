import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

/**
 * Content Integrity, Anti-Fabrication & Duplicate Validator (scripts/validate-content.ts)
 * Checks blank pages, unreplaced variables, duplicate content, fabricated speed claims, and IndexNow key consistency.
 * @param {string} rootDir
 */
export function runContentValidation(rootDir = process.cwd()) {
  const htmlFiles = collectHtmlFiles(rootDir);
  const issues = [];
  const mainHashes = new Map();

  for (const rel of htmlFiles) {
    const content = fs.readFileSync(path.join(rootDir, rel), "utf8");

    if (/\{\{[^}]+\}\}/.test(content)) {
      issues.push(`[UNREPLACED TEMPLATE VAR] ${rel}`);
    }
    if (/example\.com|localhost:\d+/i.test(content)) {
      issues.push(`[PLACEHOLDER DOMAIN/LOCALHOST] ${rel}`);
    }

    const mainMatch = content.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
    if (!mainMatch) {
      issues.push(`[MISSING <main>] ${rel}`);
      continue;
    }

    const plainText = mainMatch[1]
      .replace(/<script[\s\S]*?<\/script>/gi, "")
      .replace(/<style[\s\S]*?<\/style>/gi, "")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim();

    if (rel !== "404.html" && plainText.length < 200) {
      issues.push(`[THIN/BLANK PAGE] ${rel} (chars=${plainText.length})`);
    }

    // Detect duplicate main bodies
    const h = crypto.createHash("sha256").update(plainText).digest("hex");
    if (mainHashes.has(h)) {
      issues.push(`[DUPLICATE CONTENT] ${rel} duplicates ${mainHashes.get(h)}`);
    } else {
      mainHashes.set(h, rel);
    }

    // Guard against fabricated speed benchmarks
    if (/实测[：:]\s*\d+\s*Mbps|晚高峰实测\s*\d+/i.test(plainText)) {
      issues.push(`[POSSIBLE FABRICATED SPEED CLAIM] ${rel}`);
    }
  }

  // Validate IndexNow key file consistency
  const cfgPath = path.join(rootDir, "indexnow.config.json");
  if (!fs.existsSync(cfgPath)) {
    issues.push("[MISSING indexnow.config.json]");
  } else {
    const cfg = JSON.parse(fs.readFileSync(cfgPath, "utf8"));
    const keyFile = path.join(rootDir, `${cfg.key}.txt`);
    if (!fs.existsSync(keyFile) || fs.readFileSync(keyFile, "utf8").trim() !== cfg.key) {
      issues.push(`[INDEXNOW KEY FILE INVALID] Expected ${cfg.key}.txt`);
    }
  }

  // Validate keyword map exists and does not fabricate search volume
  const kwPath = path.join(rootDir, "docs", "keyword-map.csv");
  if (!fs.existsSync(kwPath)) {
    issues.push("[MISSING docs/keyword-map.csv]");
  } else {
    const header = fs.readFileSync(kwPath, "utf8").split(/\r?\n/)[0];
    if (/volume|搜索量/i.test(header)) {
      issues.push("[KEYWORD MAP CONTAINS VOLUME COLUMN]");
    }
  }

  return {
    passed: issues.length === 0,
    totalHtmlPages: htmlFiles.length,
    uniqueBodies: mainHashes.size,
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
