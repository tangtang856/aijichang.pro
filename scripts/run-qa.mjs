import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();

async function importTsModule(relPath) {
  const fullPath = path.join(ROOT, relPath);
  const code = fs.readFileSync(fullPath, "utf8");
  const dataUrl = `data:text/javascript;base64,${Buffer.from(code, "utf8").toString("base64")}`;
  return import(dataUrl);
}

async function main() {
  const { runSeoAudit } = await importTsModule("scripts/audit-seo.ts");
  const { runLinkCheck } = await importTsModule("scripts/check-links.ts");
  const { runContentValidation } = await importTsModule("scripts/validate-content.ts");

  const seo = runSeoAudit(ROOT);
  const links = runLinkCheck(ROOT);
  const content = runContentValidation(ROOT);
  const distExists = fs.existsSync(path.join(ROOT, "dist", "index.html"));

  const status = (ok) => (ok ? "PASS" : "FAIL");
  const now = new Date().toISOString().slice(0, 10);

  const report = `# 最终自动化验收报告（aijichang.pro）

生成日期：${now}

## 一、核心指标总览

| 检查项目 | 状态 | 实测详情 |
| --- | --- | --- |
| 静态生产构建（\`npm run build\` -> \`dist/\`） | **${status(distExists)}** | ${distExists ? "dist/ 产物完整，可直接用于 Cloudflare Pages 部署" : "尚未执行 npm run build"} |
| 缺失 / 重复 Title、Description 与 Keywords（TDK 完整度） | **${status(!seo.issues.some((x) => x.includes("TITLE") || x.includes("DESCRIPTION") || x.includes("KEYWORDS")))}** | 检查 ${seo.totalHtmlPages} 个 HTML 页面 |
| 唯一 H1 标签检查 | **${status(!seo.issues.some((x) => x.includes("H1 COUNT")))}** | 全站页面逐一核验 |
| Canonical 规范网址（\`https://aijichang.pro/\`） | **${status(!seo.issues.some((x) => x.includes("CANONICAL")))}** | 无 localhost 或测试域名残留 |
| Robots Meta 与 \`robots.txt\` | **${status(!seo.issues.some((x) => x.includes("ROBOTS") || x.includes("NOINDEX")))}** | 404 为 \`noindex, follow\`，公开页允许抓取且不封锁 CSS/JS |
| XML Sitemap（\`sitemap-index.xml\` / \`sitemap-0.xml\`） | **${status(!seo.issues.some((x) => x.includes("SITEMAP")))}** | 收录 ${seo.indexablePages} 个正式可索引 URL，已排除 404 |
| 结构化数据 Schema（JSON-LD） | **${status(!seo.issues.some((x) => x.includes("JSON-LD")))}** | 共校验通过 ${seo.schemaBlocksValidated} 个 JSON-LD 区块 |
| 严格相对路径规范（禁用 \`/\` 根绝对路径，适配 \`file://\`） | **${status(!links.issues.some((x) => x.includes("ROOT-ABSOLUTE")))}** | 扫描 ${links.totalCheckedLinks} 条站内链接与静态资源路径 |
| 失效内链与孤岛页面检查 | **${status(links.passed)}** | 孤岛页面数：${links.orphanPages.length} |
| 空白页面、未替换变量与重复正文检查 | **${status(!content.issues.some((x) => x.includes("THIN") || x.includes("TEMPLATE") || x.includes("DUPLICATE")))}** | 独立不重复正文数：${content.uniqueBodies} / ${content.totalHtmlPages} |
| 虚构测速数据防护检查 | **${status(!content.issues.some((x) => x.includes("FABRICATED")))}** | 无虚构晚高峰测速或虚假跑分 |
| IndexNow 本地配置与 Key 文件校验 | **${status(!content.issues.some((x) => x.includes("INDEXNOW")))}** | 密钥文件与 \`indexnow.config.json\` 一致 |
| IndexNow 远程在线提交（需域名上线后执行） | **NOT TESTED** | 尚未绑定上线 \`https://aijichang.pro\`，需部署后运行 \`npm run indexnow -- --verify-key\` |
| Bing Webmaster Tools 后台验证与 Sitemap 提交 | **NOT TESTED** | 需站长人工登录 Microsoft 账号完成验证与提交 |
| 线上 Lighthouse（Performance / SEO / A11y / Best Practices） | **NOT TESTED** | 需正式部署到 Cloudflare Pages 后对线上 HTTPS URL 执行实测 |

## 二、问题明细

${
  seo.issues.length + links.issues.length + content.issues.length === 0
    ? "本次自动化本地验收共发现 **0** 个阻断性问题，全部本地自动化检查项均为 **PASS**。"
    : [...seo.issues, ...links.issues, ...content.issues].map((i) => `- ${i}`).join("\n")
}

## 三、未测试项说明（诚实原则）

根据项目验收纪律，凡依赖公网域名上线或人工账号授权的外部检查项（线上 Lighthouse 实测、Bing Webmaster Tools 验证、IndexNow 远程 HTTP 200 校验）均明确标记为 **NOT TESTED**，绝不虚报为 PASS。
`;

  fs.mkdirSync(path.join(ROOT, "docs"), { recursive: true });
  fs.writeFileSync(path.join(ROOT, "docs", "final-audit.md"), report, "utf8");

  console.log(`[qa] SEO Audit: ${status(seo.passed)} (${seo.totalHtmlPages} pages, ${seo.schemaBlocksValidated} JSON-LD blocks)`);
  console.log(`[qa] Link Check: ${status(links.passed)} (${links.totalCheckedLinks} relative links checked, ${links.orphanPages.length} orphans)`);
  console.log(`[qa] Content Check: ${status(content.passed)} (${content.uniqueBodies} unique page bodies)`);
  console.log("[qa] Written docs/final-audit.md");

  if (!seo.passed || !links.passed || !content.passed || !distExists) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error("[qa] Fatal error:", err);
  process.exit(1);
});
