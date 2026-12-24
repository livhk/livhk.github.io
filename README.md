# LivHK

香港數碼・寬頻・家居維修・避坑指南網站（Astro 5 靜態網站，GitHub Actions 自動部署到 GitHub Pages）。

- 線上：https://livhk.github.io
- 倉庫：https://github.com/livhk/livhk.github.io
- 全站設定：`site.config.mjs`（品牌、網址、分類、作者、主題色、廣告、訂閱）
- 寫文章流程與檢查規則：見 `AGENTS.md`

```bash
npm ci
npm run check:content && npm run build
npm run preview
```
