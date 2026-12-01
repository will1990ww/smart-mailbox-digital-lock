# Deploy to GitHub Pages: Step by Step

About 30 minutes, in four parts. Uses **GitHub Desktop**, the easiest way to upload the hidden `.github` folder that runs the automatic deploy (GitHub's website upload often skips it).

---

## Part A: Prepare on your PC

| Step | Do this | Check |
|---|---|---|
| 1 | Install **Node.js (LTS)** from nodejs.org and **GitHub Desktop** from desktop.github.com. Sign in to GitHub Desktop. | Both installed |
| 2 | Unzip the website zip to your Desktop. | Folder `letterboxlock-website` |
| 3 | From your **current** site, copy:<br>• `assets/img/gallery/` → `src/assets/img/gallery/`<br>• `.well-known/` (if you have it) → `src/static/.well-known/`<br>• any Google/Bing verification `.html` file → `src/static/` | Photos in place |
| 4 | Open `src/data/site.mjs` in Notepad. Confirm the **prices** and **review counts**, then save. | Prices correct |
| 5 | Open the `letterboxlock-website` folder, click the File Explorer address bar, type `cmd`, press Enter, then run:<br>`npm test` | Ends with **0 error(s), 0 warning(s)** |
| 6 | Preview: run `npm run serve`, open **http://localhost:8080**. Press **Ctrl + C** to stop. | Site looks right |

`.gitignore` already excludes `dist/`. GitHub builds it on every push, so you never upload it.

## Part B: Put the files in your GitHub repository

| Step | Do this | Check |
|---|---|---|
| 7 | GitHub Desktop: **File → Clone repository**, choose your website repo, click **Clone**. Note the folder path (e.g. `Documents\GitHub\letterboxlock`). | Repo on your PC |
| 8 | **Back up the old site:** **Branch → New branch** → `old-site` → **Create** → **Publish branch**. Switch back to **main** in the "Current branch" menu. | `old-site` exists on GitHub |
| 9 | **Repository → Show in Explorer.** Delete all old files and folders. Don't touch the hidden `.git` folder; Windows normally hides it. | Folder empty |
| 10 | Copy **everything inside** `letterboxlock-website` into the repo folder, **including `.github` and `.gitignore`**. To see hidden items: File Explorer → View → Show → Hidden items. | `package.json`, `src`, `.github` in the repo root |
| 11 | GitHub Desktop: Summary `Website v3` → **Commit to main**. **Don't push yet.** | Commit made |

## Part C: Switch on automatic publishing

| Step | Do this | Check |
|---|---|---|
| 12 | github.com → your repo → **Settings → Pages → Build and deployment → Source: GitHub Actions**. | Shows "GitHub Actions" |
| 13 | Same page, **Custom domain**: `www.letterboxlock.sg` → Save → tick **Enforce HTTPS**. | "DNS check successful" |
| 14 | GitHub Desktop: **Push origin**. | Upload done |
| 15 | github.com → **Actions** tab → open **Build and deploy**. Wait 1–3 minutes. | **Green tick** on *build* and *deploy* |

## Part D: Check the live site

| Step | Do this | Check |
|---|---|---|
| 16 | Open **https://www.letterboxlock.sg** and press **Ctrl + F5**. Also check `/zh/`, `/order/`, `/products/`, `/sitemap.xml`. | New design live |
| 17 | On your phone, test the menu, an order through to WhatsApp (don't send), and the Chinese version. | All work |
| 18 | **Google Search Console → Sitemaps:** submit `https://www.letterboxlock.sg/sitemap.xml`. Then **URL Inspection → Request indexing** for the homepage and key pages. | Sitemap "Success" |

---

## Updating the site later
1. Edit a file, for example a price in `src/data/site.mjs`.
2. GitHub Desktop: **Commit to main → Push origin**.
3. GitHub rebuilds, runs the QA check and publishes. **If the check finds an error, nothing goes live.**

## If something goes wrong

| Problem | Fix |
|---|---|
| Red ✗ at **Build + QA** | Open the run, read the lines starting with ✗, fix the file, then commit and push again. |
| Red ✗ at **deploy**: "branch not allowed to deploy" | **Settings → Environments → github-pages → Deployment branches** → add `main`. Then Actions → failed run → **Re-run all jobs**. |
| 404 after deploy | Step 12: Source must be **GitHub Actions**. |
| Pages show without styling | You're on `username.github.io/repo-name/`. Use **www.letterboxlock.sg**. |
| "Not secure" or a domain warning | Wait up to 24 hours for HTTPS, then tick **Enforce HTTPS** again. |
| Still seeing the old design | **Ctrl + F5**, or open a private window. |
| `.github` folder missing on GitHub | Show hidden items (step 10), copy the folder again, commit and push. |
| **Need the old site back now** | **Settings → Pages → Source: Deploy from a branch → `old-site` / root → Save.** The old site is back within a few minutes. |

## If your domain isn't on GitHub Pages yet
In your domain provider's DNS settings:
- `www` → **CNAME** → `<your-username>.github.io`
- Bare domain → **A** records: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`

If the current site already runs on GitHub Pages, skip this.
