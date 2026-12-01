# Content Guide: Editing the Site

Everything is edited in `src/` and published with `npm test` (build + QA), then by deploying `dist/`.

## Change a price
`src/data/site.mjs` → `PRODUCTS[i].price` (or `PRICING` for extras and discounts). Rebuild. Cards, tables, the configurator, product pages, schema and the client estimate all update. The QA check fails if any page disagrees.

## Update review counts
`SITE.ratings.google.count` / `.value`, `SITE.ratings.carousell`, `SITE.ratings.asOf`.

## Add a completed job (and grow town pages)
1. Save the photo as `src/assets/img/gallery/job-NN-<type>-<town>-<hdb|condo>.jpg` (square, ~1200 px, under 200 KB).
2. Add a row to `JOBS` with `type`, `typeZh`, `town` (must match a `TOWNS` name), `home`, `alt`.
3. Rebuild. At 3 jobs in a town, `/letterbox-lock-<town>/` publishes automatically.

## Add a review
Copy it **word for word** into `REVIEWS` with its source and month. Never edit customer wording.

## Add or edit a page
Pages are objects in `src/content/pages.en.mjs` (and `pages.zh.mjs` for Chinese). Required: `path`, `title` (≤ 70 chars), `desc` (≤ 165), `h1`, `crumbs`, `blocks`. Optional: `faqs` (a visible FAQ is inserted automatically), `service`, `products`, `alt` (matching language version), `heroTheme` + `preload` for photo heroes.

For a Chinese version, add the page to `pages.zh.mjs` with `alt` pointing to the English path, and add `alt` on the English page. The build refuses one-way hreflang.

## Writing rules
- One main search phrase per page; answer the search in the first 100 words.
- Real photos only for jobs; mood images are never captioned as jobs.
- No invented specs, response times or "most customers choose" claims without data.
- Prices only come from `site.mjs`. Never type a price into page copy for a specific model.
