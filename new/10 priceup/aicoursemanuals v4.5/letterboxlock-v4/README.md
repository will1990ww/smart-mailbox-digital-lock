# Letterbox Locksmith Service: website (V4.5)

Static, fast, bilingual (English + 中文) website for **Letterbox Locksmith Service** (UEN 53231990A), Singapore.
GitHub holds the code and runs the checks; Cloudflare builds and hosts the live site. No server, no database.

- 34 pages + 404 (28 English, 6 Chinese) built from one data layer (`src/data/`).
- Prices S$75–S$120 installed (`docs/PRICE-LIST.md`); change them in one file, `src/data/catalog.mjs`.
- Registered name and UEN on every page and in structured data.
- Products straight after the hero; each lock has its own photo; "Will it fit?" guidance; problem guides.
- Contact: phone, WhatsApp, and a quote form that prepares a WhatsApp message (it says clearly you press **Send**).

## Where things are
| What | Where |
|---|---|
| Built homepage | `dist/index.html` (English), `dist/zh/index.html` (Chinese), **created by `npm run build`** |
| Prices | `src/data/catalog.mjs` (`price`); extras in `src/data/business.mjs` (`EXTRAS`, `BULK`) |
| Business name, UEN, phone, hours, reviews | `src/data/business.mjs` (`SITE`, `CLAIMS`) |
| Images | `src/assets/img/{products,projects,samples,brand}` (see `docs/ASSET-GUIDE.md`) |
| Pages | `src/content/pages.mjs` (EN), `pages.zh.mjs` (中文), `guides.mjs` |
| Components / page shell | `src/lib/html.mjs`, `src/lib/layout.mjs` |

## Commands (Node.js 22+)
```bash
npm install          # once (TypeScript for type checking)
npm run dev          # build + preview at http://localhost:8080
npm run verify       # lint + type check + build + 32 tests
npm run test:browser # browser QA (needs Python + Playwright)
npm run launch-check
```
The ZIP includes a ready-built `dist/` for review (`npm run serve`). Do **not** commit `dist/`; Cloudflare rebuilds it. No `package-lock.json` is included (registry blocked where this was built): run `npm install` once and commit the lockfile.

Deploy: `docs/DEPLOY-CLOUDFLARE.md` · Prices: `docs/PRICE-LIST.md` · What changed: `docs/V4-SUMMARY.md` · Tests: `docs/TEST-RESULTS.md`
