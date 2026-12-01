# Deploy

Upload the **contents of `dist/`** to the web root.

| Host | Notes |
|---|---|
| Netlify / Cloudflare Pages | Build command `npm test`, output `dist`. `_headers` applies the security and cache headers. |
| **GitHub Pages** | Recommended for your current setup. See the GitHub Pages section below. |
| Apache / cPanel | Upload `dist/` including `.htaccess` (HTTPS + www redirect, trailing slash, headers, gzip). |

## Before switching over
1. Back up the current site.
2. Copy `assets/img/gallery/` from the current site into `src/assets/img/gallery/`, then run `npm test` → 0 errors, 0 warnings.
3. Every existing URL is kept (`/products/`, `/lost-letterbox-key/`, `/zh/`, etc.). New URLs are additions.
4. If you use Google Analytics 4, add the GA4 tag to `src/templates/layout.mjs` (in `head()`). The site already sends `add_to_cart`, `generate_lead` and the CTA events.

## After switching over
Search Console → Sitemaps → submit `https://www.letterboxlock.sg/sitemap.xml`; request indexing for the key pages; check Core Web Vitals after 28 days.

## GitHub Pages (automatic deploy)

> **Full click-by-click guide:** [`DEPLOY-GITHUB-STEP-BY-STEP.md`](DEPLOY-GITHUB-STEP-BY-STEP.md)

The package includes `.github/workflows/deploy.yml`. Every push to `main` runs `npm test`. If it passes, `dist/` is published; if there's any error, nothing goes live.

### One-time setup
1. **Back up the old site:** in your repo, create a branch called `old-site` from `main`.
2. **Replace the repo contents** on `main` with the contents of `letterboxlock-website/` (src, build.mjs, package.json, tests, docs, .github…). Delete the old page folders; the build now generates them.
3. **Keep your existing files:**
   - `assets/img/gallery/*` → `src/assets/img/gallery/`
   - `.well-known/*` → `src/static/.well-known/`
   - any Google/Bing verification `.html` file → `src/static/`
4. **Settings → Pages → Build and deployment → Source: GitHub Actions.**
5. **Settings → Pages → Custom domain:** `www.letterboxlock.sg`, then tick **Enforce HTTPS**.
6. Commit and push. Watch the **Actions** tab; the green tick means it's live (usually 1–2 minutes).

### What GitHub Pages does and doesn't do
| Works | Doesn't work on GitHub Pages |
|---|---|
| All pages, the order page, EN/ZH, sitemap, robots.txt, 404 page | `_headers` and `.htaccess` are ignored (no custom security or cache headers) |
| HTTPS (Enforce HTTPS setting) and `/page` → `/page/` | Assets get GitHub's default ~10-minute cache. Content-hashed file names still make updates instant |
| `www` / apex redirect when DNS points to GitHub | Custom 301 redirect rules |

If you later want the security and cache headers, put Cloudflare (free) in front of GitHub Pages, or move to Cloudflare Pages or Netlify, which read `_headers`.

### Important: preview address
This site uses root paths (`/assets/...`), so it must be served at a domain root, either `www.letterboxlock.sg` or a `<username>.github.io` user site. A project address like `<username>.github.io/<repo>/` will show unstyled pages. Preview on your PC (`npm run serve`) or with Netlify Drop before switching the domain.
