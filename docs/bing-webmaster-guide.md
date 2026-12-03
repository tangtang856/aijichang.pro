# Bing Webmaster Tools 完整配置与运营操作指南（aijichang.pro）

本指南面向正式域名 `https://aijichang.pro`，覆盖从站点验证、Sitemap 提交、IndexNow 联调到索引覆盖率与抓取排错的全流程。

> **人工操作提示**：以下涉及 Microsoft 账号登录、DNS 记录添加及 Bing 后台授权的步骤**必须由站长本人手动登录完成**，脚本无法代为登录或验证。

---

## 1. 网站所有权验证（需人工登录）

1. 访问 [Bing Webmaster Tools](https://www.bing.com/webmasters) 并使用 Microsoft 账号登录。
2. 点击 **Add a site（添加站点）**，输入正式根域名：`https://aijichang.pro`。
3. 推荐使用以下两种方式之一完成验证：
   - **DNS TXT 验证（推荐，最稳妥）**：复制 Bing 提供的 TXT 记录值，前往 Cloudflare DNS 管理后台为 `aijichang.pro` 添加一条 `TXT` 记录，保存后回到 Bing 点击 Verify。
   - **XML 文件验证**：下载 Bing 提供的 `BingSiteAuth.xml`，将其放入本站根目录并推送部署至 Cloudflare Pages，确认 `https://aijichang.pro/BingSiteAuth.xml` 返回 HTTP 200 后点击 Verify。

---

## 2. Sitemap 提交（需人工操作）

站点上线并确保 HTTPS 可正常访问后：

1. 在 Bing Webmaster Tools 左侧进入 **Sitemaps**。
2. 点击 **Submit sitemap**，填入：
   `https://aijichang.pro/sitemap-index.xml`
3. 等待抓取完成，核对已发现 URL 数量与本站 51 个可索引页面一致（`404.html` 已被排除在 Sitemap 外）。

---

## 3. IndexNow 验证与日常提交流程

本站根目录已内置 IndexNow 验证密钥文件：

- Key 文件路径：`https://aijichang.pro/8f4e2a9c7d1b6e3f5a0c4d8e2b7a9f1c.txt`
- 配置文件：`indexnow.config.json`（也可通过环境变量 `INDEXNOW_KEY` 覆盖）

### 3.1 上线后验证 Key 文件

部署完成后，在终端运行：

```bash
npm run indexnow -- --verify-key
```

确认返回 HTTP 200 且文本内容与配置 Key 完全匹配。

### 3.2 仅提交新增或更新的页面（推荐日常用法）

本站 IndexNow 模块会自动对比 `.indexnow-state.json` 中的页面内容哈希，**绝不会在每次构建时无差别重复提交全站 URL**：

```bash
# 预览本次有哪些新增或改动的 URL（不发送网络请求）
npm run indexnow -- --dry-run

# 仅提交新增或有改动的 URL
npm run indexnow

# 提交单个指定 URL
npm run indexnow -- --url https://aijichang.pro/review/flyingbird/

# 批量提交指定多个 URL
npm run indexnow -- --urls https://aijichang.pro/ranking/value/,https://aijichang.pro/compare/
```

> **重要说明**：IndexNow API 返回 HTTP 200 / 202 仅代表 Bing 已成功接收通知队列，**并不等同于页面已经被 Bing 收录或获得排名**。实际收录状态需通过 URL Inspection 与 Index Coverage 复核。

---

## 4. URL Inspection（URL 检查）

当核心落地页（如首页、`/recommend/budget/`、`/ranking/value/`、`/compare/`）更新后：

1. 进入左侧 **URL Inspection**。
2. 输入完整正式 URL（带尾部斜杠，如 `https://aijichang.pro/ranking/value/`）。
3. 检查三项结果：
   - **Indexing status**：确认未被 `noindex` 或 `robots.txt` 阻拦。
   - **Canonical URL**：确认与页面 `<link rel="canonical">` 一致。
   - **Markup / Structured Data**：确认 `BreadcrumbList`、`Article`、`ItemList`、`FAQPage` 无语法报错。

---

## 5. Search Performance（搜索表现监控）

上线 2–4 周后，在 **Search Performance** 重点追踪主攻关键词群的展示量（Impressions）、点击率（CTR）与平均排名：

- 核心词：`机场推荐`、`机场节点`、`性价比机场`、`梯子推荐`、`vpn`、`vpn机场`、`vpn节点`、`vpn推荐`
- 长尾词：各品牌名称 + `评测` / `套餐` / `官网`，以及 `Clash Verge Rev 教程`、`小火箭配置` 等教程词。

若某些页面展示高但点击率偏低，可针对性优化对应页面的 `<title>` 与 `<meta name="description">`，切忌跨页面堆砌完全相同的标题导致内部竞争。

---

## 6. Index Coverage 与 Crawl Issues（索引覆盖与抓取排错）

每周定期查看 **Site Explorer / Index Coverage** 与 **Crawl Control**：

- 排查是否存在意外 404、软 404 或重定向链。
- 确认 `robots.txt` 未屏蔽 `css/style.css` 或 `js/app.js`。
- 排查是否存在重复规范网址（Duplicate Canonical）提示。
- 如发现某品牌页面价格变动或失效，优先更新 `src/data/airports.ts` 与对应 HTML 页面并记录新的核验日期，再通过 `npm run indexnow` 推送单页更新。
