# Changelog

## 3.0.2 (2026-10-27): Deployment guide
- Added `docs/DEPLOY-GITHUB-STEP-BY-STEP.md` (GitHub Desktop setup, checks, updates, troubleshooting, rollback, DNS).
- `.gitignore` now excludes `dist/` (built by GitHub Actions).
- Linked the guide from `START-HERE.md` and `docs/DEPLOY.md`.

## 3.0.1 (2026-10-27): GitHub Pages deploy
- Added `.github/workflows/deploy.yml`: build + QA + publish on every push to `main`; a failed QA blocks the deploy.
- Build now writes `.nojekyll` and `CNAME`, and copies `src/static/` (for `.well-known/` and verification files) to the site root.
- `docs/DEPLOY.md`: GitHub Pages setup, limitations and preview notes.

## 3.0.0 (2026-10-27): Full website rebuild

### Added
- Minimal full-bleed design system: full-screen photo panels, spec strips, a two-button pattern, a header that adapts to each panel, and a slide-in menu.
- **Order configurator** (`/order/`, `/zh/order/`): model, colour, quantity, mailbox condition, timing, live estimate, a "Help me choose" quiz, a multi-lock list saved on the device, deep links (`/order/?model=P4`), and a sticky price bar.
- **9 product pages** per language with specs, pros/cons and Product + Offer structured data.
- New pages: superglued lock, broken key stuck, lock not turning, moving-in checklist, cam size guide, clockwise/anti-clockwise guide, guides hub, areas hub.
- Chinese site expanded from 1 to 17 pages (home, order, products, digital, no-battery, price, lost key, replacement, 9 product pages).
- Single data source `src/data/site.mjs`; town pages generated automatically at 3+ real jobs.
- SEO: unique titles and descriptions, canonical, reciprocal hreflang, BreadcrumbList, Service, Product, ItemList and FAQPage schema, sitemap with hreflang alternates, robots.txt.
- Ops: `_headers` (Netlify/Cloudflare) and `.htaccess` (Apache) with HTTPS/www redirect, security headers and long-term caching for assets; `site.webmanifest`; helpful 404.
- QA: `tests/check.mjs` covers 60 files: titles, descriptions, H1, canonical, JSON-LD validity, FAQ parity, prices vs data, hreflang targets, internal links and anchors, duplicate ids, image alt and dimensions, `noopener`, no address in WhatsApp links, sitemap coverage.
- Analytics events: `add_to_cart`, `generate_lead`, `quiz_answer` and click events for every CTA (GA4 or GTM).

### Changed
- **One price list everywhere** (fixes the S$50–S$85 vs S$60–S$95 mismatch, pending owner confirmation).
- **One model name everywhere** (e.g. P4 is always "WT Digital Touch-PIN Lock").
- Reviews are labelled with their true source; the HDB-approval FAQ answer is softened.
- Hero images in WebP (8–105 KB) with responsive `srcset`; hero preloaded; all images lazy-loaded with set dimensions.

### Removed
- Inline MRT lists (replaced by a station search box).
- Repeated promise copy (stated in full once per page).
