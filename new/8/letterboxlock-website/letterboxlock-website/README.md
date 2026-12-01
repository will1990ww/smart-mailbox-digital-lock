# letterboxlock.sg

Static, bilingual (EN/ZH) website for Letterbox Lock Singapore. Zero runtime dependencies.

```bash
npm test         # build + whole-site QA
npm run serve    # preview dist/ at http://localhost:8080
```

## Architecture

```
src/data/site.mjs ──┐                         ┌─> dist/**/index.html (59 pages)
src/content/*.mjs ──┼─> build.mjs ─(templates)─┼─> dist/sitemap.xml (+hreflang), robots.txt
src/assets/*      ──┘                         ├─> dist/_headers, .htaccess, site.webmanifest, 404.html
                                              └─> dist/assets (css/js cache-busted by content hash)
```

* **One source of truth.** Prices, names and ratings flow into page copy, product cards, comparison tables, the order configurator, JSON-LD and the client script. `tests/check.mjs` fails the build if any page shows a price that differs from the data file.
* **Pages are data.** Each page is an object of `{ path, title, desc, h1, crumbs, faqs, blocks[] }`. Blocks: `panel, phead, promise, products, compare, extras, steps, tiles, split, prose, table, reviews, gallery, faq, related, areas, band, configurator`.
* **Guard rails in the build:** unique paths, two-way hreflang pairs, FAQ schema always matching a visible FAQ, and title/description length warnings.
* **Town pages publish automatically** once a town has 3 or more real jobs in `JOBS` (prevents doorway pages).

## Docs
See `START-HERE.md` and `docs/`.
