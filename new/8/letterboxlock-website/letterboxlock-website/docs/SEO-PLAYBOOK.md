# SEO Playbook

No website can guarantee a first-page position. This build gives Google the strongest possible on-site signals. Rankings then depend on your **Google Business Profile, reviews and links** (see `GBP-AND-REVIEWS.md`).

## 1. Keyword → page map (one main phrase per page, so your pages don't compete with each other)

| Page | Main phrase | Supporting phrases |
|---|---|---|
| `/` | letterbox lock Singapore | letter box lock, mailbox lock, letterbox locksmith |
| `/products/` | letterbox lock price list / models | compare letterbox locks |
| `/digital-letterbox-lock/` | digital letterbox lock | letterbox digital lock, digital mailbox lock, keypad, PIN |
| `/no-battery-letterbox-lock/` | keyless letterbox lock / combination | number lock, password lock, 3-digit, 4-digit, battery-free |
| `/letterbox-lock-price/` | letterbox lock replacement cost | how much to change letterbox lock |
| `/letterbox-lock-replacement/` | letterbox lock replacement | change letterbox lock |
| `/letterbox-lock-installation/` | letterbox lock installation | mailbox lock installation |
| `/lost-letterbox-key/` | lost letterbox key | letterbox locked out, open letterbox |
| `/24-hour-letterbox-locksmith/` | 24 hour letterbox locksmith | letterbox locksmith near me |
| `/hdb-letterbox-lock/` | HDB letterbox lock | HDB mailbox lock |
| `/bto-letterbox-lock/` | BTO letterbox lock | BTO group buy letterbox |
| `/condo-mailbox-lock/` | condo mailbox lock | MCST mailbox |
| `/mailbox-lock-replacement/` | mailbox lock replacement (landed/outdoor) | gate mailbox lock |
| `/group-letterbox-lock-replacement/` | bulk letterbox lock replacement | town council, MCST |
| `/superglued-letterbox-lock/` | superglued letterbox lock | vandalised letterbox |
| `/broken-key-stuck-letterbox/` | broken key stuck in letterbox | key snapped |
| `/letterbox-lock-not-turning/` | letterbox lock not turning / stiff | jammed letterbox lock |
| `/guides/letterbox-lock-cam-size/` | letterbox lock 16mm 20mm | cam lock size |
| `/guides/clockwise-anticlockwise-letterbox-lock/` | anti-clockwise letterbox lock | clockwise cam lock |
| `/products/p*/` | model name + "letterbox lock" | e.g. "WT digital letterbox lock" |
| `/zh/*` | 信箱锁, 电子信箱锁, 信箱密码锁, 信箱钥匙丢失 | 组屋信箱锁 |

**Verify with real data:** Google Ads Keyword Planner (location: Singapore) and Search Console → Performance → Queries. Re-map pages every quarter.

## 2. What every page already has
- A unique `<title>` (≤ 70 chars) and description (≤ 165 chars). The build warns if any are too long, and the QA check fails on duplicates.
- One H1, breadcrumbs, a visible "Updated" date, canonical, reciprocal hreflang (EN↔ZH).
- JSON-LD: `Locksmith` (24/7, area served, price range, offer catalogue), `WebSite`, `WebPage`, `BreadcrumbList`, plus `Service`, `Product` + `Offer`, `ItemList` and `FAQPage` where relevant.
  - FAQ rich results stopped showing in Google Search in May 2026. FAQPage markup is still valid, does no harm, and other search engines and AI tools can read it.
- Internal links: header, slide-in menu, footer, a "Related" block on every page, and product ↔ category ↔ guide links.
- Speed: hero images in WebP (8–105 KB) with `srcset`, preloaded hero, lazy-loaded images with set dimensions, one CSS and one JS file (content-hashed and cached for a year), system fonts.

## 3. Town pages (no doorway pages)
`TOWN_PAGE_MIN_JOBS = 3`. Add each real job to `JOBS` in `src/data/site.mjs`. When a town reaches 3 jobs, `npm run build` publishes `/letterbox-lock-<town>/` with those photos, links it from the areas list and adds it to the sitemap. **Current status: 0 published (8 jobs across 8 towns).**

Priority towns to photograph first: Punggol, Tengah, Sengkang, Tampines, Woodlands, Yishun, Jurong West.

## 4. After launch
1. Search Console: submit `sitemap.xml`, request indexing for `/`, `/zh/`, `/products/`, `/lost-letterbox-key/`, `/digital-letterbox-lock/`.
2. 301-redirect any old URLs that changed (none are expected; all existing folders are kept).
3. Weekly: Search Console queries; refresh pages with high impressions and low clicks (improve the title and description first).
4. Monthly: add new jobs and photos, check Core Web Vitals, review the keyword map.
