# Test results: V4.5 (actual output, 2026-12-01, Node v24.22.1, Chromium via Playwright)

| # | Check | Result |
|---|---|---|
| 1 | V4.4 rebuilt from the owner's V4.3 files before the price change | Identical to delivered V4.4: CSS `18bbf2a7e4`, JS `ea9e5945a7`; 32/32 tests |
| 2 | Lint | 0 problems |
| 3 | Type check (TypeScript 5.8.3) | 0 errors |
| 4 | Build on a clean copy | 34 pages + 404 + 8 redirect rules |
| 5 | Automated tests | **32/32 pass** (structured-data prices are checked against the catalogue) |
| 6 | Old prices (S$50/55/60/65) anywhere in the built pages | **0 pages** |
| 7 | Spot check | Home "from S$75", lost key "from S$100", digital "from S$85", price page "S$75 to S$120", priceRange S$75–S$120, all 9 product offers, quote-form prices, Chinese pages |
| 8 | Browser QA | **55/55 pass** incl. quote estimate 5×S$100 − 5% + 5×S$25 + S$10 = S$610 and Chinese message with P2 S$75 |

## npm test
```
✔ business data: registered name and UEN are set and approved (0.968387ms)
✔ header: the registered name is the main brand on every page (EN and 中文) (0.583923ms)
✔ footer: registered name and UEN on every page (1.412155ms)
✔ structured data: Locksmith name, legalName and UEN identifier; social tags use the new name (3.26149ms)
✔ about, terms, privacy and warranty name the registered business and UEN in the page text (1.94923ms)
✔ hero shows the UEN trust chip and ratings (EN and 中文) (0.206858ms)
✔ old website name no longer appears as a brand in visible text (4.69491ms)
✔ colour pairs meet WCAG AA (45.900842ms)
✔ every image in assets.mjs exists in its folder at the right size (4:3) (6.993425ms)
✔ no stray or misnamed files in products/, projects/ or samples/ (1.013152ms)
✔ products/: each of the 9 locks has its own photo, used on its card in both languages (6.605392ms)
✔ products/: a missing product photo falls back to the category sample (never a broken image) (0.991411ms)
✔ projects/: sample job photos are never published; real ones are, with captions (2.982414ms)
✔ unique titles (≤ 65) and descriptions (≤ 160) on every page (5.30668ms)
✔ exactly one h1 and no skipped heading levels (2.392102ms)
✔ canonical, lang, viewport, Open Graph and CSP on every page (1.365513ms)
✔ hreflang pairs are reciprocal (0.808524ms)
✔ structured data parses, matches visible content, and invents nothing (47.636235ms)
✔ internal links, anchors and assets resolve (9.662943ms)
✔ _redirects: every old URL (with and without slash) 301s to a live page (0.956612ms)
✔ images have alt text and dimensions; sample photos are labelled (1.695575ms)
✔ forms: every control has a label; contact links are correct (3.532836ms)
✔ honesty: no unsupported superlatives, ranking or guarantee claims (6.523931ms)
✔ no inline scripts or styles (CSP-compatible) (2.010375ms)
✔ sitemap lists every page once and nothing else; robots allows crawling (1.382269ms)
✔ Cloudflare files: wrangler.jsonc, _headers, 404; no GitHub Pages or Render leftovers (0.589568ms)
✔ products appear right after the hero on the homepage (English and Chinese) (0.531211ms)
✔ quote form is honest: never claims to have sent anything (0.945118ms)
✔ Chinese pages: each has an English pair, a working language switch and Chinese navigation and footer (3.028376ms)
✔ sitemap carries hreflang alternates for every language pair (0.474866ms)
✔ problem guides: distinct pages, linked from the hub and from related service pages (10.296949ms)
✔ live-site URLs are preserved or redirected (0.198248ms)
ℹ tests 32
ℹ pass 32
ℹ fail 0
```

## Browser QA
```
PASS  mobile 360: no console errors on 34 pages
PASS  mobile 360: no horizontal overflow
PASS  mobile 360: no broken images
PASS  tablet 768: no console errors on 34 pages
PASS  tablet 768: no horizontal overflow
PASS  tablet 768: no broken images
PASS  desktop 1366: no console errors on 34 pages
PASS  desktop 1366: no horizontal overflow
PASS  desktop 1366: no broken images
PASS  header shows "Letterbox Locksmith Service" in full, no overlaps, at 16 widths from 320 to 1920 px (EN and 中文)
PASS  mobile /: first product card within 1.2 screens  (top=749px)
PASS  mobile /: UEN trust chip visible in the hero
PASS  mobile /zh/: first product card within 1.2 screens  (top=630px)
PASS  mobile /zh/: UEN trust chip visible in the hero
PASS  mobile: body bottom padding ≥ contact bar height  (bar 62px, padding 62px)
PASS  mobile: last footer line sits above the contact bar  (gap 82px vs bar 62px)
PASS  mobile: buttons are at least 44px tall
PASS  mobile 360/390: no button, chip or price label is cut off
PASS  menu opens
PASS  menu closes with Escape and returns focus
PASS  filter "Digital" shows only P4 and P7  (['P4', 'P7'])
PASS  filter "No battery" shows 7 locks  (7)
PASS  first Tab reaches the skip link
PASS  second Tab reaches the brand link (home)
PASS  focused element has a visible outline  (solid)
PASS  skip link moves focus to main
PASS  language switch: /products/ → /zh/products/  (http://127.0.0.1:48811/zh/products/)
PASS  language switch: /zh/products/ → /products/  (http://127.0.0.1:48811/products/)
PASS  quote: ?lock=P8 preselects the lock
PASS  quote: empty submit shows field errors  (['q-name-err', 'q-phone-err', 'q-service-err', 'q-postal-err'])
PASS  quote: focus moves to the first invalid field
PASS  quote: invalid fields get aria-invalid
PASS  quote: no message prepared on invalid submit
PASS  quote: bad phone rejected
PASS  quote: estimate = 5×S$100 − 5% + 5×S$25 + S$10 = S$610  (Estimate: S$610 (5 × P8 S$100 = S$500, Bulk discount −S$25, Opening locked box +S$125, Urgent visit +S$10). Fi)
PASS  quote: opens WhatsApp with the business number  (https://wa.me/6583417888?text=Hi%2C%20I%27d%20like%20a%20quo)
PASS  quote: message includes name, phone, service, lock, price and postal code  (Hi, I'd like a quote for a letterbox lock.

Name: Tan Ah Kow
Phone: 9123 4567
Service: Los)
PASS  quote: result panel says to press Send (no fake success)
PASS  ZH: validation messages are in Chinese
PASS  ZH: Chinese WhatsApp message with the P2 price S$75  (您好，我想索取信箱锁报价。

姓名: 陈先生
电话: 81234567
服务: 更换信箱锁
锁款: P2 免电池密码锁（S$75）
数量: 1
邮编: 6401)
PASS  no-JS: form posts to wa.me with the message as "text"  ({'action': 'https://wa.me/6583417888', 'method': 'get', 'text': True})
PASS  301 redirect /order/ → /quote/  (301 /quote/)
PASS  301 redirect /order → /quote/  (301 /quote/)
PASS  301 redirect /guides/digital-vs-combination-letterbox-lock/ → /digital-letterbox-lock/  (301 /digital-letterbox-lock/)
PASS  301 redirect /interior-designers-developers/ → /group-letterbox-lock-replacement/  (301 /group-letterbox-lock-replacement/)
PASS  no trailing slash → /products/  (307)
PASS  direct access: all 34 sitemap URLs return 200
PASS  security headers sent (CSP, nosniff, frame-ancestors)
PASS  CSS cached long-term (immutable)
PASS  unknown URL returns the 404 page with status 404
PASS  perf /: LCP 1092 ms, FCP 1092 ms, CLS 0.000
PASS  perf /products/: LCP 548 ms, FCP 548 ms, CLS 0.000
PASS  perf /quote/: LCP 596 ms, FCP 596 ms, CLS 0.000
PASS  perf /zh/: LCP 796 ms, FCP 796 ms, CLS 0.000
PASS  perf /about/: LCP 1068 ms, FCP 704 ms, CLS 0.000

55/55 passed
```

## Not performed
| Check | Why |
|---|---|
| npm install / lockfile | Registry blocked here |
| Real Cloudflare / GitHub runs | No account access |
| Lighthouse, real phones | Not available here |
