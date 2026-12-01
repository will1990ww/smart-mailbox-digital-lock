# Change log: letterboxlock.sg fixes (27 October 2026)

All changes were applied to the `dist.zip` bundle you supplied and verified on the result. Measurements come from the same local test setup before and after: mobile Lighthouse 12 with simulated throttling, Chromium browser tests, and a full crawl of every page's links, metadata, hreflang and structured data.

## Results at a glance

| Measure | Before | After |
|---|---|---|
| Broken internal references | 252 references to 17 missing files (all 9 product photos and all 8 job photos) | **0** |
| Chinese pages | 17 | **31** (14 new) |
| Links on Chinese pages that led to English pages | Many menu, footer and in-text links sent Chinese readers to English pages | **406 links** now open the new Chinese version; the **72** links to pages still only in English (mainly Service areas and Guides) are marked （英文） |
| Sitemap | 59 URLs | **73 URLs**, every language pair with hreflang alternates |
| Lighthouse Accessibility (key pages) | 92–97 | **100** on all 8 pages tested |
| Lighthouse Best Practices | 96–100 | **100** |
| Lighthouse SEO | 92–100 | **100** |
| Lighthouse Performance | 94–100 | 85–100. Medians of 3 runs: homepage 99 → 96, Chinese homepage 97 → 94. Single runs overlap heavily between the builds, and the 17 photos that now load add some weight |
| WhatsApp button contrast (white text) | 3.09:1, fails WCAG AA | **5.02:1**, passes |
| Browser regression tests | n/a | **46 / 46 pass** |
| Duplicate titles or descriptions, hreflang, canonical or structured-data errors | 0 | 0 |

## 1. Order flow and conversion (`assets/js/site.js`, `site.zh.js`)

Both language scripts are now generated from one shared source, so a fix cannot reach one language and miss the other.

| Problem | Fix |
|---|---|
| **Send order could open WhatsApp twice or lose the order page.** `window.open(..., 'noopener')` returns `null` even when it works, so the old code treated success as "popup blocked" and redirected the page as well | Mobile opens WhatsApp once, in the same tab. Desktop opens exactly one new tab and keeps the order page. Both are covered by tests |
| On desktop, nothing showed that a lock had been added: the count sat only in the mobile bar, which is hidden from 900 px | A new **Order** link in the desktop header shows a live count. The duplicate *Order* item in the main menu was removed |
| The order list had no quantity change, an unnamed ×, and an empty-list message that never appeared | Each line has − / + controls, the remove button names the product, the empty-list message shows when the list is empty, and the total updates live |
| With JavaScript off or blocked, the order form did nothing | On the order page (English and Chinese), a WhatsApp-photo and call box replaces the form whenever the script cannot run. Elsewhere, controls that need the script (quiz, filters, add buttons, colour pickers, Menu button) are hidden, so nothing looks broken |
| On the lost-key pages, the urgent WhatsApp message said "locked / jammed" | It now says the key is lost (English and Chinese) |
| `add_to_cart` was recorded twice per click, and WhatsApp and call clicks were not reported as distinct events | One event per action. A built-in GA4 loader (off until you add an ID; see `README_DEPLOY.md`) sends `whatsapp_click` and `call_click` (with button placement), `generate_lead` (with the estimated order value), `add_to_cart`, `quiz_answer` and `lang_switch` |
| Jammed-lock fee shown as "from +S$25" | "from +S$25 per mailbox" (Chinese: 每个信箱 +S$25 起), matching how the calculator charges |
| Mobile menu: focus could leave the open menu, and the page behind stayed interactive | Focus stays inside the menu, the page behind is made inert, and Escape closes the menu and returns focus to the Menu button |

## 2. Content visible to every visitor, and to Google and AI crawlers

Scroll-reveal sections, the six product cards outside the "top picks" on the homepage and the HDB page, and the extra FAQ answers were hidden by CSS until the script ran, so with JavaScript off or blocked they never appeared. Hiding now happens only once the script is confirmed running. If `site.js` fails to load, the page detects it at load time and shows everything.

## 3. Photos

All 17 referenced photos were restored from the live site, with metadata removed (one, the P6 photo, carried EXIF data) and a maximum width of 1,200 px. The job-gallery thumbnails now load 640 px versions while the enlarged view still opens the full photo, which cut the Chinese HDB page from 814 KiB to 438 KiB.

## 4. Accuracy and trust (wording)

| Before | After | Why |
|---|---|---|
| "from S$75 all-in" | "from S$75 including the new lock" | "All-in" implied no other charges, but urgent and jammed fees can apply |
| "Opening starts from S$25 per unit" | "Opening is S$25 per mailbox" | The price page and the calculator charge a flat S$25 |
| "5% off from 5 units" | "5% off locks from 5 units" | The discount applies to the locks, as the calculator applies it |
| "Verified Carousell review" | "Carousell review" | "Verified" claims a check the page cannot show |
| "Trusted by Singapore residents since 2015" | "Rated by Singapore residents, on Carousell since 2015" | Says exactly what the evidence supports |
| "Singapore's dedicated letterbox lock specialist" (all pages and business schema) | "A letterbox lock specialist serving all of Singapore" | Avoids an unprovable exclusivity claim |
| "Our toughest build" and "Toughest body in the range" (P9) | "Zinc-alloy body with 4 dials and 10,000 combinations" and "Solid zinc-alloy body" | Specification instead of an untestable superlative |
| "Every MRT station, every postal code" | "Every MRT line, islandwide" | Accurate and still strong |
| Footer "Open 24 hours, every day" | "...(urgent visits subject to availability)" | Sets fair expectations for night call-outs |

## 5. Google search and AI answers

**Titles and descriptions.** 14 English and 5 Chinese titles were rewritten around how people search (for example *Letterbox Lock Replacement Singapore | From S$50 Installed*, *Lost Letterbox Key Singapore | Opened & Replaced from S$75*, *新加坡信箱锁｜换锁开锁 24 小时，含安装 S$50 起*), all within 60 characters. Nine English and five Chinese descriptions were rewritten to fit the display length. The 404 page keeps its own title.

**Descriptive H1s.** Ten slogan headings became descriptive headings, with each slogan kept as the small line above:

| Page | Old H1 | New H1 |
|---|---|---|
| Home | Letterbox Locks, Installed | Letterbox Lock Replacement Singapore |
| 24-hour | 24 Hours. Every Day. | 24-Hour Letterbox Locksmith, Islandwide |
| Bulk | One Partner. The Whole Block. | Bulk Letterbox Lock Replacement |
| No-battery | No Key. No Battery. | No-Battery Combination Letterbox Lock |
| BTO | New BTO? Go Keyless. | BTO Letterbox Lock Replacement |
| Landed and outdoor | Built for the Weather | Landed & Outdoor Mailbox Lock Replacement |
| HDB | HDB Letterbox Locks | HDB Letterbox Lock Replacement |
| Condo | Condo Mailbox Locks | Condo Mailbox Lock Replacement |
| Areas | Service areas | Letterbox Lock Service Areas in Singapore |
| 中文首页 | 信箱锁，装好再付款 | 新加坡换信箱锁，装好再付款 |

**Other fixes.** "Learn more" links now say what they open. The products page has a correct heading order. The 14 new language pairs carry `hreflang`, and the English page's 中文 switch opens its own Chinese page instead of the Chinese home. The sitemap was rebuilt from the actual pages. The new Chinese pages carry Chinese `WebPage`, `BreadcrumbList`, `Service` and `FAQPage` structured data, built from the visible text.

## 6. Chinese site

**New pages (14):** `/zh/24-hour-letterbox-locksmith/`, `/zh/hdb-letterbox-lock/`, `/zh/condo-mailbox-lock/`, `/zh/mailbox-lock-replacement/`, `/zh/letterbox-lock-installation/`, `/zh/group-letterbox-lock-replacement/`, `/zh/interior-designers-developers/`, `/zh/compatibility-guide/`, `/zh/repair-or-replace/`, `/zh/about/`, `/zh/warranty/`, `/zh/terms/`, `/zh/privacy-policy/`, `/zh/cancellation/`.

These pages were translated from the corrected English with an AI model (`gpt-6.1-sol`), using Singapore terminology (组屋（HDB）, 预购组屋（BTO）, 共管公寓, 管理委员会（MCST）, 市镇理事会, 信箱 rather than 邮箱) and the current Chinese pages as a style reference. Each page was validated automatically: identical HTML structure, unchanged links and attributes, and every S$ price kept. Product cards reuse the existing Chinese cards, so names and prices match the product pages exactly. The four legal pages state that the English version prevails, with a link to it. **Have a native Chinese speaker read the four legal pages before relying on them.**

**Wording fixes on existing Chinese pages:** 发一张信箱正面照片，我们先确认合适锁款; 适合组屋信箱的同规格替换锁; product names 大转盘易握式密码信箱锁 and 密码锁（附备用钥匙）; 看过视频确认可用才付款; 请发送信箱正面照片及邮编（或前两位邮区号）; 团购／管理委员会（MCST）; 预购组屋（BTO） at first mention; footer payment methods 银行转账 · 现金; and the remove button label 移除.

## 7. Accessibility

WhatsApp green changed from `#1fa855` to `#15803d` (white text now 5.02:1). The logo link name now matches its visible text. The lightbox button says "Close photo" (it said "Close menu"). Colour swatches have names. The filter and FAQ buttons announce what they control and whether it is open, and invalid form fields are flagged to screen readers.

## 8. Technical

Added `.nojekyll` so GitHub Pages serves every file as is. Script and stylesheet versions (`?v=`) are now content hashes, so browsers fetch a new file only when it has changed. The Chinese font stack now includes Noto Sans SC and Noto Sans CJK SC, so Android and Linux devices pick Simplified Chinese glyph shapes. No original file was removed.

## Not changed: needs your input or a content decision

| Item | Note |
|---|---|
| Google Business Profile, reviews, UEN and registered name | See `README_DEPLOY.md`. These are the biggest remaining levers for local ranking and trust |
| Claims to confirm | "on Carousell since 2015", the review counts, "27 HDB towns", 24-hour availability, and the P6 and P9 "rain-exposed" suitability |
| Similar product pages | 25 page pairs (mostly P3 to P9) share over 60% of their wording. Adding one unique paragraph per lock (best use, door type, an installation photo) would help these pages rank on their own |
| A 0.4–0.5 s style-and-layout task on the homepage | Present in the original as well (full-screen panels with blur effects). A design-level optimisation candidate; scores are still 94–100 |
