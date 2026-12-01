# letterboxlock.sg — v3

Static, zero-dependency site generator for **Letterbox Lock Singapore**.
24 pages (22 English + Chinese homepage + 404) built from one data source.

## Commands
| Command | What it does |
|---|---|
| `npm run build` | Production build into the project root (clean URLs `/products/`) |
| `npm run preview` | Offline build into `preview/` — double-click `preview/index.html` |
| `npm run serve` | Local server on http://localhost:8080 (`node serve.mjs preview` for the preview build) |
| `npm run check` | Quality gate: titles, descriptions, canonicals, one H1, JSON-LD, alt/size on images, every internal link + anchor, banned outdated text |
| `npm test` | Pricing engine + data tests (`node --test`) |
| `npm run package` | `deploy/letterboxlock-site.zip` with only deployable files |
| `npm run all` | build → check → test → package |
| `npm run review:add` | Add a genuine review interactively |

## Structure
```
src/data/site.json      business, pricing, 9 products, gallery, MRT/LRT, towns, FAQ  ← single source of truth
src/data/reviews.json   genuine public reviews + rating badges
src/lib/                html helpers, icons, i18n strings (EN/ZH), shared components, layout
src/pages/home.mjs      homepage (EN + ZH)
src/pages/inner.mjs     17 service/guide pages + 4 legal pages
build.mjs / build-pages.mjs   generator
checks.mjs              post-build validator (used by CI)
assets/js/pricing.js    pure pricing engine (unit-tested)
assets/js/app.js        UI: filters, compare, order list, WhatsApp hand-off, lightbox, MRT search
assets/js/data.js       generated client data
.htaccess / _headers    Apache or Netlify/Cloudflare: HTTPS+www, /index.html→/ redirect, security + cache headers
.github/workflows/ci.yml   build + check + test on every push
```

## Design decisions
- **Classic `defer` scripts and relative paths** so the site also works when opened from disk (module scripts and `/root` paths do not).
- **Production links are clean** (`products/`); `.htaccess` 301-redirects the old `/products/index.html` URLs Google indexed.
- **No review schema** — Google ignores self-published reviews for stars; reviews are shown for people, with source links.
- **Privacy** — block, unit and full postal code never enter the WhatsApp URL; the copy button puts them on the clipboard instead.
- **Images** — `assets/img/gallery/*.jpg` and `og-cover.jpg` are your existing photos. A neutral placeholder is shown if one is missing; `npm run check` lists any missing file.
