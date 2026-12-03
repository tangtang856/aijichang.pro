import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const ROOT = process.cwd();
const CONFIG_PATH = path.join(ROOT, "indexnow.config.json");

function loadConfig() {
  const raw = JSON.parse(fs.readFileSync(CONFIG_PATH, "utf8"));
  const key = process.env.INDEXNOW_KEY || raw.key;
  return {
    ...raw,
    key,
    keyLocation: `${raw.baseUrl}/${key}.txt`
  };
}

function appendLog(logFile, entry) {
  const full = path.join(ROOT, logFile);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.appendFileSync(full, `${JSON.stringify({ timestamp: new Date().toISOString(), ...entry })}\n`, "utf8");
}

function parseSitemapUrls() {
  const sitemapPath = path.join(ROOT, "sitemap-0.xml");
  if (!fs.existsSync(sitemapPath)) {
    throw new Error("sitemap-0.xml not found.");
  }
  const xml = fs.readFileSync(sitemapPath, "utf8");
  const urls = [];
  const regex = /<loc>(.*?)<\/loc>/g;
  let match;
  while ((match = regex.exec(xml)) !== null) {
    urls.push(match[1].trim());
  }
  return urls;
}

function urlToLocalHtml(url, baseUrl) {
  const rel = url.replace(baseUrl, "").replace(/^\/+/, "");
  if (!rel) return path.join(ROOT, "index.html");
  return path.join(ROOT, rel, "index.html");
}

function hashFile(filePath) {
  if (!fs.existsSync(filePath)) return null;
  const content = fs.readFileSync(filePath);
  return crypto.createHash("sha256").update(content).digest("hex");
}

function loadState(stateFile) {
  const full = path.join(ROOT, stateFile);
  if (!fs.existsSync(full)) return { hashes: {} };
  return JSON.parse(fs.readFileSync(full, "utf8"));
}

function saveState(stateFile, state) {
  const full = path.join(ROOT, stateFile);
  fs.writeFileSync(full, JSON.stringify(state, null, 2) + "\n", "utf8");
}

async function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function verifyKeyFile(cfg) {
  const localKeyPath = path.join(ROOT, `${cfg.key}.txt`);
  const localOk = fs.existsSync(localKeyPath) && fs.readFileSync(localKeyPath, "utf8").trim() === cfg.key;
  console.log(`[indexnow] Local key file (${cfg.key}.txt): ${localOk ? "OK" : "MISSING/MISMATCH"}`);

  try {
    const res = await fetch(cfg.keyLocation);
    const text = (await res.text()).trim();
    const remoteOk = res.ok && text === cfg.key;
    console.log(`[indexnow] Remote key URL (${cfg.keyLocation}): HTTP ${res.status} (${remoteOk ? "VERIFIED" : "MISMATCH"})`);
    appendLog(cfg.logFile, { action: "verify-key", status: res.status, remoteOk, localOk });
    return localOk && remoteOk;
  } catch (err) {
    console.log(`[indexnow] Remote key check failed (expected if domain is not yet deployed): ${err.message}`);
    appendLog(cfg.logFile, { action: "verify-key", error: err.message, localOk });
    return false;
  }
}

async function submitUrls(cfg, urls, dryRun = false) {
  if (urls.length === 0) {
    console.log("[indexnow] No new or updated URLs detected. Skipping submission (prevents unnecessary full-site pings).");
    return { ok: true, submitted: 0 };
  }

  const payload = {
    host: cfg.host,
    key: cfg.key,
    keyLocation: cfg.keyLocation,
    urlList: urls
  };

  if (dryRun) {
    console.log(`[indexnow] Dry-run mode. Would submit ${urls.length} URL(s):`);
    urls.forEach((u) => console.log(`  - ${u}`));
    return { ok: true, submitted: 0, dryRun: true };
  }

  let lastError = null;
  for (let attempt = 1; attempt <= cfg.maxRetries; attempt++) {
    try {
      const res = await fetch(cfg.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify(payload)
      });
      const responseText = await res.text();
      appendLog(cfg.logFile, {
        action: "submit",
        attempt,
        urlCount: urls.length,
        status: res.status,
        response: responseText.slice(0, 300)
      });

      if (res.status === 200 || res.status === 202) {
        console.log(
          `[indexnow] Submitted ${urls.length} URL(s) -> HTTP ${res.status}. Note: HTTP ${res.status} confirms IndexNow receipt, not guaranteed Bing indexing.`
        );
        return { ok: true, status: res.status, submitted: urls.length };
      }

      lastError = new Error(`HTTP ${res.status}: ${responseText}`);
      console.warn(`[indexnow] Attempt ${attempt}/${cfg.maxRetries} failed (${lastError.message}).`);
    } catch (err) {
      lastError = err;
      appendLog(cfg.logFile, { action: "submit", attempt, urlCount: urls.length, error: err.message });
      console.warn(`[indexnow] Attempt ${attempt}/${cfg.maxRetries} network error: ${err.message}`);
    }

    if (attempt < cfg.maxRetries) {
      await sleep(cfg.retryDelayMs * attempt);
    }
  }

  throw lastError || new Error("IndexNow submission failed after retries.");
}

async function main() {
  const args = process.argv.slice(2);
  const cfg = loadConfig();

  if (args.includes("--verify-key")) {
    await verifyKeyFile(cfg);
    return;
  }

  const dryRun = args.includes("--dry-run");
  const singleIdx = args.indexOf("--url");
  const batchIdx = args.indexOf("--urls");

  if (singleIdx !== -1 && args[singleIdx + 1]) {
    const targetUrl = args[singleIdx + 1].trim();
    if (!targetUrl.startsWith(cfg.baseUrl)) {
      throw new Error(`URL must start with ${cfg.baseUrl}`);
    }
    await submitUrls(cfg, [targetUrl], dryRun);
    return;
  }

  if (batchIdx !== -1 && args[batchIdx + 1]) {
    const list = args[batchIdx + 1]
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    for (const u of list) {
      if (!u.startsWith(cfg.baseUrl)) {
        throw new Error(`URL must start with ${cfg.baseUrl}: ${u}`);
      }
    }
    await submitUrls(cfg, list, dryRun);
    return;
  }

  // Diff-based incremental submission (new or changed HTML pages only)
  const allUrls = parseSitemapUrls();
  const state = loadState(cfg.stateFile);
  const nextHashes = { ...(state.hashes || {}) };
  const changed = [];

  for (const url of allUrls) {
    const file = urlToLocalHtml(url, cfg.baseUrl);
    const h = hashFile(file);
    if (!h) continue;
    if (state.hashes?.[url] !== h) {
      changed.push(url);
      nextHashes[url] = h;
    }
  }

  const result = await submitUrls(cfg, changed, dryRun);
  if (result.ok && !dryRun && changed.length > 0) {
    saveState(cfg.stateFile, { lastSubmittedAt: new Date().toISOString(), hashes: nextHashes });
  }
}

main().catch((err) => {
  console.error(`[indexnow] Error: ${err.message}`);
  process.exit(1);
});
