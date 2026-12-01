# Asset replacement guide

Generated from `src/data/assets.mjs` by `npm run docs:assets`. Every image has **two files**, 480×360 and 960×720 px (4:3, WebP).

**Sample images are AI-generated illustrations created for this project with Microsoft Copilot.** No third-party photos, stock libraries or external image links are used. Check Microsoft's current terms for AI-generated images before relying on them long term. Every sample shows a visible "Sample photo" / "示例图片" label, and project samples are **never published**, so no sample is presented as your product or completed work.

## Folders
| Folder | What goes in it | Shown where |
|---|---|---|
| `src/assets/img/products/` | One photo per lock, P1–P9 | Each lock's product card (English and Chinese) |
| `src/assets/img/projects/` | Up to 8 completed-job photos | Homepage "Recent jobs" gallery, **only after you mark them real** |
| `src/assets/img/samples/` | General scene images | Guides, service pages, category fallback |
| `src/assets/img/brand/` | Logo icons and social share image | Browser tab, home screen, link previews |

## How to replace a photo (any folder)
1. Take a photo: landscape, at least 960×720 px, well lit, in focus. **No unit numbers, names, mail or faces.** Ask the MCST before photographing a condo mail room.
2. Save it in `originals/` with the **exact key name** from the tables below, e.g. `originals/product-p2-battery-free-combination.jpg`.
3. Run `npm install --no-save sharp` (once), then `npm run images`. Both sizes are written into the right folder. A wrong name is reported and skipped.
4. In `src/data/assets.mjs`, set `sample: false` for that key and rewrite `alt` (and `altZh`) to describe your photo.
5. **Project photos only:** also edit `caption` / `captionZh` in `JOB_PHOTOS` (`src/data/business.mjs`), e.g. "Keyless upgrade, Tampines HDB".
6. Run `npm run verify`, then commit and push. Cloudflare rebuilds the site.

**Safety nets:** a missing product photo falls back to its category sample (no broken image). `npm test` fails on a wrong name or size, or a file not listed in `assets.mjs`. Preview the gallery with samples locally: `SHOW_SAMPLE_PROJECTS=1 npm run dev`.

## Product photos: `src/assets/img/products/`
| Lock (price) | Key | Save your original as | Files on the site | Recommended photo | Status |
|---|---|---|---|---|---|
| P1 Traditional Key Lock (S$75) | `product-p1-traditional-key-lock` | `originals/product-p1-traditional-key-lock.jpg` | `product-p1-traditional-key-lock-480.webp`<br>`product-p1-traditional-key-lock-960.webp` | Your own photo of the P1 Traditional Key Lock fitted on a letterbox door | Sample |
| P2 Battery-Free Combination (S$75) | `product-p2-battery-free-combination` | `originals/product-p2-battery-free-combination.jpg` | `product-p2-battery-free-combination-480.webp`<br>`product-p2-battery-free-combination-960.webp` | Your own photo of the P2 Battery-Free Combination fitted on a letterbox door | Sample |
| P3 Combination + Backup Key (S$80) | `product-p3-combination-backup-key` | `originals/product-p3-combination-backup-key.jpg` | `product-p3-combination-backup-key-480.webp`<br>`product-p3-combination-backup-key-960.webp` | Your own photo of the P3 Combination + Backup Key fitted on a letterbox door | Sample |
| P4 WT Digital Touch-PIN Lock (S$85) | `product-p4-wt-digital-touch-pin` | `originals/product-p4-wt-digital-touch-pin.jpg` | `product-p4-wt-digital-touch-pin-480.webp`<br>`product-p4-wt-digital-touch-pin-960.webp` | Your own photo of the P4 WT Digital Touch-PIN Lock fitted on a letterbox door | Sample |
| P5 Ergonomic Combination Lock (S$85) | `product-p5-ergonomic-combination` | `originals/product-p5-ergonomic-combination.jpg` | `product-p5-ergonomic-combination-480.webp`<br>`product-p5-ergonomic-combination-960.webp` | Your own photo of the P5 Ergonomic Combination Lock fitted on a letterbox door | Sample |
| P6 Zinc Alloy Combination Lock (S$90) | `product-p6-zinc-alloy-combination` | `originals/product-p6-zinc-alloy-combination.jpg` | `product-p6-zinc-alloy-combination-480.webp`<br>`product-p6-zinc-alloy-combination-960.webp` | Your own photo of the P6 Zinc Alloy Combination Lock fitted on a letterbox door | Sample |
| P7 Horizontal Digital Lock (S$90) | `product-p7-horizontal-digital` | `originals/product-p7-horizontal-digital.jpg` | `product-p7-horizontal-digital-480.webp`<br>`product-p7-horizontal-digital-960.webp` | Your own photo of the P7 Horizontal Digital Lock fitted on a letterbox door | Sample |
| P8 4-Digit High Security (S$100) | `product-p8-4-digit-high-security` | `originals/product-p8-4-digit-high-security.jpg` | `product-p8-4-digit-high-security-480.webp`<br>`product-p8-4-digit-high-security-960.webp` | Your own photo of the P8 4-Digit High Security fitted on a letterbox door | Sample |
| P9 4-Digit Zinc Alloy (S$120) | `product-p9-4-digit-zinc-alloy` | `originals/product-p9-4-digit-zinc-alloy.jpg` | `product-p9-4-digit-zinc-alloy-480.webp`<br>`product-p9-4-digit-zinc-alloy-960.webp` | Your own photo of the P9 4-Digit Zinc Alloy fitted on a letterbox door | Sample |

## Project photos: `src/assets/img/projects/`
| Slot | Key | Save your original as | Files on the site | Sample caption (edit for the real job) | Status |
|---|---|---|---|---|---|
| 1 | `project-01-hdb-keyless-upgrade` | `originals/project-01-hdb-keyless-upgrade.jpg` | `project-01-hdb-keyless-upgrade-480.webp`<br>`project-01-hdb-keyless-upgrade-960.webp` | Keyless upgrade, HDB letterbox | Sample |
| 2 | `project-02-bto-block-replacement` | `originals/project-02-bto-block-replacement.jpg` | `project-02-bto-block-replacement-480.webp`<br>`project-02-bto-block-replacement-960.webp` | Block-wide replacement, BTO lift lobby | Sample |
| 3 | `project-03-lost-key-opening` | `originals/project-03-lost-key-opening.jpg` | `project-03-lost-key-opening-480.webp`<br>`project-03-lost-key-opening-960.webp` | Lost-key opening and new lock, HDB | Sample |
| 4 | `project-04-digital-lock-install` | `originals/project-04-digital-lock-install.jpg` | `project-04-digital-lock-install-480.webp`<br>`project-04-digital-lock-install-960.webp` | Digital keypad lock installed | Sample |
| 5 | `project-05-condo-combination-upgrade` | `originals/project-05-condo-combination-upgrade.jpg` | `project-05-condo-combination-upgrade-480.webp`<br>`project-05-condo-combination-upgrade-960.webp` | Combination upgrade, condo mailbox | Sample |
| 6 | `project-06-mcst-bulk-mail-room` | `originals/project-06-mcst-bulk-mail-room.jpg` | `project-06-mcst-bulk-mail-room-480.webp`<br>`project-06-mcst-bulk-mail-room-960.webp` | MCST bulk job, condo mail room | Sample |
| 7 | `project-07-jammed-lock-replaced` | `originals/project-07-jammed-lock-replaced.jpg` | `project-07-jammed-lock-replaced-480.webp`<br>`project-07-jammed-lock-replaced-960.webp` | Jammed lock replaced, HDB corridor | Sample |
| 8 | `project-08-landed-outdoor-lock` | `originals/project-08-landed-outdoor-lock.jpg` | `project-08-landed-outdoor-lock-480.webp`<br>`project-08-landed-outdoor-lock-960.webp` | Outdoor zinc-alloy lock, landed home | Sample |

## Scene images: `src/assets/img/samples/`
| Key | Save your original as | Files on the site | Where it appears | Recommended replacement | Status |
|---|---|---|---|---|---|
| `sample-combination-dial-lock` | `originals/sample-combination-dial-lock.jpg` | `sample-combination-dial-lock-480.webp`<br>`sample-combination-dial-lock-960.webp` | Product cards for combination locks (P2, P3, P5, P6, P8, P9) in English and Chinese; no-battery page; cam-size guide | A clear photo of each combination lock you sell, fitted on a mailbox door | Sample |
| `sample-digital-keypad-lock` | `originals/sample-digital-keypad-lock.jpg` | `sample-digital-keypad-lock-480.webp`<br>`sample-digital-keypad-lock-960.webp` | Product cards for digital locks (P4, P7) in English and Chinese; digital page | Photo of the WT touch-PIN lock (P4) and the horizontal digital lock (P7) | Sample |
| `sample-hdb-letterbox-wall` | `originals/sample-hdb-letterbox-wall.jpg` | `sample-hdb-letterbox-wall-480.webp`<br>`sample-hdb-letterbox-wall-960.webp` | Key lock card (P1); HDB page; replacement pages (EN/ZH); about page; how-to-change and direction guides | A real HDB letterbox bank you have worked on (no unit numbers visible) | Sample |
| `sample-corridor-at-night` | `originals/sample-corridor-at-night.jpg` | `sample-corridor-at-night-480.webp`<br>`sample-corridor-at-night-960.webp` | Lost key pages (EN/ZH); urgent page; superglued and broken-key guides | A real night job photo (no personal details visible) | Sample |
| `sample-condo-mail-room` | `originals/sample-condo-mail-room.jpg` | `sample-condo-mail-room-480.webp`<br>`sample-condo-mail-room-960.webp` | Condo page; bulk / group page | A real condo mail room after a bulk job (with MCST permission) | Sample |

## Brand images: `src/assets/img/brand/`
| Image | File | Size | Where it appears | Status |
|---|---|---|---|---|
| Social share image | `src/assets/img/brand/og-image.jpg` | 1200×630 JPG | Link previews (WhatsApp, Facebook, LinkedIn). Shows "Letterbox Locksmith Service" and the UEN over a sample photo | Sample background |
| Logo icons | favicon.svg, favicon-32.png, apple-touch-icon.png (180), icon-192.png, icon-512.png | 32–512 px | Browser tab, home screen | Letterbox-and-keyhole mark (replace with your official logo if you have one) |
| Header / footer logo | Inline in `src/lib/layout.mjs` (`LOGO`) | Vector | Every page | Same mark as favicon.svg |
