# Letterbox Lock Singapore: Website v3. Start Here

A complete rebuild of **www.letterboxlock.sg**: 59 pages (42 English, 17 Chinese) generated from **one data file**, in a minimal, full-bleed design style. No dependencies, just Node 18+.

## 5-minute launch

```bash
# 1. Bring over your real photos (product + job photos from the current site)
cp -r <current-site>/assets/img/gallery  src/assets/img/gallery

# 2. Confirm prices, ratings and jobs (the ONLY file you normally edit)
open src/data/site.mjs

# 3. Build + check (must end with "0 error(s)" and, after step 1, "0 warning(s)")
npm test

# 4. Preview locally → http://localhost:8080
npm run serve

# 5. Deploy: GitHub Pages → docs/DEPLOY-GITHUB-STEP-BY-STEP.md (other hosts → docs/DEPLOY.md)
```

## Owner sign-off before going live

| # | Item | Where |
|---|------|-------|
| 1 | **Prices.** This build uses S$50–S$85. Your old /products/ page showed S$60–S$95. Pick one list | `src/data/site.mjs` → `PRODUCTS[].price`, `PRICING` |
| 2 | Google and Carousell review counts are current | `SITE.ratings` |
| 3 | Official Google "Ask for reviews" link | `SITE.links.google` |
| 4 | Legal pages read correctly for your business (warranty, terms, cancellation, privacy) | `src/content/pages.en.mjs` → "COMPANY & LEGAL" |
| 5 | A native speaker proofreads the Chinese copy | `src/content/pages.zh.mjs`, `strings.mjs` |
| 6 | Hero images are mood images (generated with Microsoft Copilot), not job photos. Replace them with your own photography when available | `src/assets/img/hero/` |

UEN and registered business name are **not shown anywhere**, by owner decision.

## Where things are

| Path | What |
|---|---|
| `src/data/site.mjs` | **Single source of truth**: business details, prices, products, reviews, jobs, towns, MRT |
| `src/content/` | Page copy: `pages.en.mjs`, `pages.zh.mjs`, shared UI text `strings.mjs` |
| `src/templates/` | `layout.mjs` (head, SEO, schema, header, footer), `blocks.mjs` (page sections) |
| `src/assets/` | `css/site.css` (design system), `js/site.js` (interactivity), `img/` |
| `build.mjs` | Generates `dist/`: pages, sitemap, robots, headers, redirects, manifest, 404 |
| `tests/check.mjs` | Whole-site QA: SEO, schema, links, prices, privacy, accessibility basics |
| `docs/` | Playbooks: SEO, Google Business Profile, content, design, deploy, QA |
| `docs/DEPLOY-GITHUB-STEP-BY-STEP.md` | **Full GitHub Pages guide**: setup, checks, updates, troubleshooting, rollback |
| `dist/` | Ready-to-deploy output (already built) |
