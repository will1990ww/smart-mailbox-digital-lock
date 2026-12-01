# letterboxlock.sg: fixed website package (27 October 2026)

This package contains the complete, corrected website, ready to deploy. Every fix was applied to the `dist.zip` bundle you supplied and then checked automatically: 46 browser tests, a full link, metadata and structured-data audit of all 74 pages, and mobile Lighthouse runs. The full list of changes, with before and after measurements, is in `CHANGELOG.md`.

## What is in the zip

| Item | What it is | Upload it? |
|---|---|---|
| `dist/` | The complete website: 74 pages (43 English, 31 Chinese), assets, sitemap, robots, CNAME | **Yes, this is the site** |
| `README_DEPLOY.md` | This guide | No |
| `CHANGELOG.md` | Every change, and the reason for it | No |
| `tools/set_ga4.py` | Adds your Google Analytics 4 ID safely (see below) | No |
| `maintainer-source/` | Build script, script source, Chinese translation files and test suite, for a developer's reference | No |

## How to deploy

Your `CNAME` file (`www.letterboxlock.sg`) and the folder you showed indicate the site is served by **GitHub Pages**. Deployment just replaces the files in that repository with the contents of `dist/`.

1. **Make a restore point.** In the repository, create a tag or branch of the current version (for example `git tag before-2026-10-27 && git push --tags`), or download a copy of the current folder.
2. **Copy `dist/` over the repository root, overwriting existing files.** Do not delete files that exist only in the repository (for example `.well-known/` or `.htaccess`); nothing in this package needs them removed. Make sure the hidden files `.nojekyll` and `_headers` are copied too.
3. **Commit and push.**
   ```bash
   git add -A
   git commit -m "Site fixes: order flow, photos, Chinese pages, SEO and accessibility"
   git push
   ```
4. **Wait 1 to 3 minutes** for GitHub Pages to publish, then hard-refresh the site.

If you move to Netlify or Cloudflare Pages later, upload the same `dist/` folder: those hosts read `_headers` (security headers and long-term caching of `/assets/`). GitHub Pages ignores `_headers` and `.htaccess`, and that is fine.

To roll back, check out the tag from step 1 and push again.

## Checks after deploying (about 15 minutes)

| Check | How | Expected result |
|---|---|---|
| Photos | Open `/products/` and `/hdb-letterbox-lock/` on your phone | All 9 product photos and the job photos show |
| Order flow | On your phone, open `/order/`, enter a postal code, tap **Send order** | WhatsApp opens **once**, with the order text filled in |
| Desktop cart | On a computer, add a lock on `/products/` | The header shows **Order 1** |
| Chinese pages | Open `/zh/hdb-letterbox-lock/` and tap **English** | Switches to the matching English page |
| Sitemap | Google Search Console → Sitemaps → submit `https://www.letterboxlock.sg/sitemap.xml` | 73 URLs discovered |
| New Chinese pages | Search Console → URL Inspection → *Request indexing* for the 14 new `/zh/...` pages (listed in `CHANGELOG.md`) | Indexed over the following days |
| Structured data | Run `https://search.google.com/test/rich-results` on the homepage and `/products/p2-battery-free-combination/` | No errors |

## Turning on Google Analytics 4 (recommended)

Analytics is built in but **switched off until you add your ID**, so the site does not load any tracking script without one. The site sends these events: `whatsapp_click`, `call_click`, `add_to_cart`, `generate_lead` (order sent to WhatsApp, with the estimated value), `quiz_answer` and `lang_switch`.

1. Create a GA4 property and copy the measurement ID (it looks like `G-ABC123XYZ9`).
2. In the folder that contains `dist/`, run `python3 tools/set_ga4.py G-ABC123XYZ9`. The tool writes the ID into both language scripts and updates the version on every page so browsers download the new file.
3. Deploy `dist/` again.
4. In GA4, mark `generate_lead`, `whatsapp_click` and `call_click` as **key events**. These show which pages and buttons produce enquiries.

If you use Google Tag Manager instead, leave the ID empty: the same events are pushed to `window.dataLayer`.

## Actions only you can take (these affect sales and Google ranking more than code)

| Action | Why it matters |
|---|---|
| **Google Business Profile:** set it up as a service-area business (category *Locksmith*, service area *Singapore*), add the phone number, hours, job photos and the website, and ask every satisfied customer for a review | Google says local results depend on relevance, distance and prominence, and reviews are part of prominence. This is the strongest lever for the map pack and "near me" searches |
| **Confirm the facts the site states**, and update them as they change: "on Carousell since 2015", the review figures (5.0 from 28 Google reviews; 4.99 from 135 Carousell reviews), "27 HDB towns", 24-hour availability, and that P6 and P9 suit rain-exposed mailboxes | Accurate claims protect trust, and AI answers repeat what your pages say. Anything you cannot stand behind should be edited or removed |
| **Show your business identity:** the registered business name and UEN on the About page and in the footer | Builds buyer trust and helps Google and AI assistants recognise the business as a real entity |
| **Keep prices in sync:** prices appear in the page text and in the first line of `assets/js/site.js` and `site.zh.js`, which drives the order calculator | A mismatch between the page and the calculator costs trust at checkout |

## If you edit the site by hand later

After changing `assets/css/site.css`, `assets/js/site.js` or `assets/js/site.zh.js`, change the `?v=...` value where that file is referenced in the pages (any new value works). Otherwise some visitors keep the old cached file. `tools/set_ga4.py` does this automatically for the two scripts.
