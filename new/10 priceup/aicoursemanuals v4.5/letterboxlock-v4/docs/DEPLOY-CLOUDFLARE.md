# Deploy: GitHub → Cloudflare (step by step)

GitHub stores the code and runs the checks (`.github/workflows/ci.yml`). Cloudflare builds `main` with `npm run verify` and only publishes `dist/` if every check passes. No server, no database, no Render.

## Option A (recommended): Cloudflare Workers static assets, DNS on Cloudflare
| Step | Do this | You should see |
|---|---|---|
| 1 | GitHub Desktop → your repo → Branch → New branch `v4-5`. Copy in all project files **except** `dist/` and `node_modules/` (include hidden `.github/`, `.gitignore`, `.env.example`; Windows: View → Show → Hidden items). Commit → Publish branch | Branch on GitHub |
| 2 | GitHub → Pull requests → New → base `main`, compare `v4-5` | Green **CI** tick; built site under the run's Artifacts → dist |
| 3 | Cloudflare → Workers & Pages → Create → **Import a repository (GitHub)** → choose the repo | Settings form |
| 4 | Name **`letterboxlock-sg`** (must equal `name` in `wrangler.jsonc`). Production branch `main`. Build command `npm install --no-audit --no-fund && npm run verify`. Deploy command `npx wrangler deploy`. Turn on builds for non-production branches → Save and Deploy | First build runs |
| 5 | Open the preview URL for `v4-5` from the build log, on your phone | V4.5 on `*.workers.dev` |
| 6 | Check: header name, prices (P1 S$75 … P9 S$120), WhatsApp, Call, quote form (EN and 中文), `/order/` → `/quote/` | All correct |
| 7 | Merge the pull request (never force-push) | Live on workers.dev |
| 8 | Cloudflare → Add a domain → `letterboxlock.sg` → Free plan → check imported DNS (keep MX/email) → at your .sg registrar replace the nameservers with Cloudflare's → wait for **Active** | Zone active |
| 9 | Worker → Settings → Domains & Routes → Add → Custom domain → `www.letterboxlock.sg` (delete the old GitHub Pages `www` record first if asked) | HTTPS on www |
| 10 | Bare domain → www: DNS `A @ 192.0.2.1` **Proxied**, then Rules → Redirect Rules → template "Redirect from root to WWW" (301). Remove old GitHub Pages `A` records | `letterboxlock.sg/x` → `https://www.letterboxlock.sg/x` |
| 11 | GitHub → Settings → Pages → unpublish | Only one copy live |

## Option B: Cloudflare Pages, keep DNS where it is
Workers & Pages → Create → **Pages** → Import from Git. Build command as above, output directory `dist`, branch `main`. Custom domains → `www.letterboxlock.sg` → at your DNS provider `CNAME www → <project>.pages.dev`. If the build complains about `wrangler.jsonc`, delete that file.

## Build variables (optional, no secrets)
`GA4_ID`, `GOOGLE_SITE_VERIFICATION`, `BING_SITE_VERIFICATION`, `INDEXNOW_KEY` (see `.env.example`). Never set `SHOW_SAMPLE_PROJECTS` on Cloudflare.

## Updating (e.g. prices)
Branch → edit `src/data/catalog.mjs` → `npm run verify` → commit → pull request (CI + preview URL) → merge. Live in a few minutes.

## Rolling back
Cloudflare → Deployments → previous version → **Rollback** (instant), or GitHub → Revert the pull request.

## Costs (checked Nov 2026; prices change)
Cloudflare Free plan: static requests free and unlimited; Workers Builds 3,000 build minutes/month; no per-request Worker charges. Domain renewal unchanged.
