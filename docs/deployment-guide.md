# GitHub 与 Cloudflare Pages 正式部署指南（aijichang.pro）

本站采用 **纯静态 HTML + 原生 CSS + 零框架轻量原生 JS** 架构，兼具“本地双击 `index.html`（`file://` 协议）即刻预览”与“Cloudflare Pages 秒级部署上线”双重能力。

---

## 一、项目结构概览

- 根目录纯静态站点：`index.html`、`recommend/`、`ranking/`、`airport/`、`review/`、`compare/`、`guides/`、`blog/`、`glossary/`、`about/`、`contact/`、`editorial-policy/`、`privacy-policy/`、`disclaimer/`、`404.html`
- 样式与轻量脚本：`css/style.css`、`js/app.js`、`js/airports-data.js`
- 统一机场数据库：`src/data/airports.ts`
- SEO 静态文件：`robots.txt`、`sitemap-index.xml`、`sitemap-0.xml`、`8f4e2a9c7d1b6e3f5a0c4d8e2b7a9f1c.txt`
- 自动化校验与工具脚本：`scripts/build.mjs`、`scripts/indexnow.mjs`、`scripts/audit-seo.ts`、`scripts/check-links.ts`、`scripts/validate-content.ts`

---

## 二、本地预览与构建验证

### 1. 本地直接双击打开（`file://`）

直接双击项目根目录的 `index.html`，所有 CSS、JS 与全部 188 个站内页面跳转均采用严格相对路径，无需启动本地服务器即可完整浏览、搜索与使用横向对比工具。

### 2. 本地生产构建与自动化验收

```bash
# 运行静态构建（校验并输出纯净静态产物至 dist/）
npm run build

# 运行全站 SEO、相对路径链接与内容合规性审计，生成 docs/final-audit.md
npm run audit
```

---

## 三、Cloudflare Pages 部署步骤（需人工登录 Cloudflare 后台）

1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**。
2. 授权并选择 GitHub 仓库：`tangtang856/aijichang.pro`。
3. 配置构建参数：
   - **Production branch**：`main`
   - **Framework preset**：`None`
   - **Build command**：`npm run build`
   - **Build output directory**：`dist`
   - *(备选极速模式：由于根目录本身已是完整纯静态 HTML，也可将 Build command 留空、Output directory 设为 `.`，但推荐保留 `npm run build` + `dist` 以自动过滤 `docs/`、`scripts/` 与 `src/` 源码目录不暴露到公网！)*
4. 点击 **Save and Deploy**，等待约 10–20 秒完成全球边缘发布。

---

## 四、绑定正式自定义域名 `aijichang.pro`

1. 进入已创建的 Cloudflare Pages 项目 → **Custom domains** → **Set up a custom domain**。
2. 输入 `aijichang.pro`，按向导完成 Cloudflare DNS CNAME/ALIAS 绑定并自动签发 SSL/TLS 证书。
3. （可选）将 `www.aijichang.pro` 通过 Cloudflare Bulk Redirect / Redirect Rule 301 重定向至 `https://aijichang.pro/`，确保全站统一规范域名。
4. 在 **SSL/TLS → Edge Certificates** 中开启 **Always Use HTTPS**。

---

## 五、上线后必检清单

1. 访问 `https://aijichang.pro/` 确认样式、导航、搜索弹窗与 `/compare/` 对比工具全部正常。
2. 访问 `https://aijichang.pro/robots.txt`、`https://aijichang.pro/sitemap-index.xml`、`https://aijichang.pro/sitemap-0.xml` 确认均返回 HTTP 200。
3. 访问 `https://aijichang.pro/8f4e2a9c7d1b6e3f5a0c4d8e2b7a9f1c.txt` 确认返回 IndexNow 密钥文本。
4. 按 [docs/bing-webmaster-guide.md](bing-webmaster-guide.md) 在 Bing Webmaster Tools 完成站点验证与 Sitemap 提交。
5. 使用 Google Chrome DevTools Lighthouse 或 PageSpeed Insights 对上线域名执行真实 Performance / SEO / Accessibility / Best Practices 评分测试。
