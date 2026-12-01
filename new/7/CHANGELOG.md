# v3.0.0 — 13 Oct 2026

## Why v3
v2 looked broken when opened from a folder (root-relative paths + module script), shipped only 2 pages, and did not match your Node project layout. v3 fixes all three.

## Site
- All 24 pages rebuilt from one data file: home (EN/ZH), products, price, replacement, installation, 24-hour, digital, no-battery, lost key, HDB, BTO (new), condo, landed/outdoor, trade, bulk, compatibility, repair-or-replace, about, warranty, terms, cancellation, privacy, 404.
- Live-site contradictions removed: 09:00–21:00 vs 24 hours; S$60–S$95 vs S$50–S$85; old model names on /products/.
- Real reviews: six letterbox-lock reviews from the Carousell profile, quoted unedited with source + month; Carousell 4.99 / 135 badge; Google button (add rating when ready).
- Restored everything the original homepage had: guarantee card, 8 "why" cards, "How we work", trade partners + project CTA, all 18 gallery photos, group section, MRT search, block/unit + copy button.
- MRT/LRT: Punggol Coast, Hume, CCL6 stations; BP/SK/PG LRT; TEL5/DTL3e flagged "opening soon".
- Products page keeps the advantages / considerations / "not the best choice when" content, without "pending supplier confirmation" text.

## Engineering
- Node 18+, zero dependencies; matches your existing file names (build.mjs, build-pages.mjs, checks.mjs, serve.mjs, package.mjs).
- checks.mjs validates every page; 19 unit tests; GitHub Actions CI.
- .htaccess/_headers: HTTPS + www, /index.html → / redirects, security and cache headers.
- Missing-photo fallback, toast + order counter on inner pages, localStorage order list shared across pages.
