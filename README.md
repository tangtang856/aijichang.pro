# AI机场志（aijichang.pro）

面向中文用户的机场推荐、VPN 节点资料库、多维度排行榜、横向对比工具与全平台配置教程静态门户，针对 Bing 自然搜索进行全面技术 SEO 优化。

## 技术特点

- **纯静态 HTML + 原生 CSS + 零框架轻量 JS**：无任何重型前端构建框架或外部 UI 库，首屏秒开。
- **全站严格相对路径**：全部 CSS、JS 与站内链接均采用标准相对路径（无 `/` 根绝对路径），支持本地直接双击 `index.html`（`file://`）及 Cloudflare Pages 线上部署无缝运行。
- **统一机场数据源**：集中维护于 `src/data/airports.ts`（前端镜像 `js/airports-data.js`），严守公开资料与未核实项透明区分原则，绝不虚构测速结果。
- **完整 Bing SEO 与 IndexNow**：内置 `sitemap-index.xml`、`sitemap-0.xml`、`robots.txt`、JSON-LD 结构化数据及增量式 IndexNow CLI（`npm run indexnow`）。

## 常用命令

```bash
# 生产静态打包（输出至 dist/，适配 Cloudflare Pages）
npm run build

# 全站 SEO、相对路径链接与内容合规验收（生成 docs/final-audit.md）
npm run audit

# IndexNow 增量预览与提交（仅提交新增或有变动的 URL）
npm run indexnow -- --dry-run
npm run indexnow -- --verify-key
npm run indexnow
```

## 相关文档

- [关键词映射表](docs/keyword-map.csv)
- [Bing Webmaster Tools 操作指南](docs/bing-webmaster-guide.md)
- [GitHub 与 Cloudflare Pages 部署指南](docs/deployment-guide.md)
- [自动化 QA 验收报告](docs/final-audit.md)
