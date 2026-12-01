#!/usr/bin/env node
/** Generates docs/ASSET-GUIDE.md from src/data/assets.mjs, src/data/catalog.mjs and JOB_PHOTOS. */
import { writeFileSync } from 'node:fs';
import { IMAGES, OG_IMAGE, imageDir } from '../src/data/assets.mjs';
import { PRODUCTS } from '../src/data/catalog.mjs';
import { JOB_PHOTOS } from '../src/data/business.mjs';

/** @param {string} k */
const files = (k) => IMAGES[k].widths.map((w) => `\`${k}-${w}.webp\``).join('<br>');
/** @param {string} k */
const status = (k) => (IMAGES[k].sample ? 'Sample' : '**Real**');
const sorted = [...PRODUCTS].sort((a, b) => a.id.localeCompare(b.id, 'en', { numeric: true }));
const prodRows = sorted.map((p) => `| ${p.id} ${p.name} (S$${p.price}) | \`${p.photo}\` | \`originals/${p.photo}.jpg\` | ${files(p.photo)} | ${IMAGES[p.photo].replaceWith} | ${status(p.photo)} |`);
const projRows = JOB_PHOTOS.map((j, i) => `| ${i + 1} | \`${j.image}\` | \`originals/${j.image}.jpg\` | ${files(j.image)} | ${j.caption} | ${status(j.image)} |`);
const sceneRows = Object.keys(IMAGES).filter((k) => imageDir(k) === 'samples').map((k) => `| \`${k}\` | \`originals/${k}.jpg\` | ${files(k)} | ${IMAGES[k].usedOn} | ${IMAGES[k].replaceWith} | ${status(k)} |`);

const md = `# Asset replacement guide

Generated from \`src/data/assets.mjs\` by \`npm run docs:assets\`. Every image has **two files**, 480×360 and 960×720 px (4:3, WebP).

**Sample images are AI-generated illustrations created for this project with Microsoft Copilot.** No third-party photos, stock libraries or external image links are used. Check Microsoft's current terms for AI-generated images before relying on them long term. Every sample shows a visible "Sample photo" / "示例图片" label, and project samples are **never published**, so no sample is presented as your product or completed work.

## Folders
| Folder | What goes in it | Shown where |
|---|---|---|
| \`src/assets/img/products/\` | One photo per lock, P1–P9 | Each lock's product card (English and Chinese) |
| \`src/assets/img/projects/\` | Up to 8 completed-job photos | Homepage "Recent jobs" gallery, **only after you mark them real** |
| \`src/assets/img/samples/\` | General scene images | Guides, service pages, category fallback |
| \`src/assets/img/brand/\` | Logo icons and social share image | Browser tab, home screen, link previews |

## How to replace a photo (any folder)
1. Take a photo: landscape, at least 960×720 px, well lit, in focus. **No unit numbers, names, mail or faces.** Ask the MCST before photographing a condo mail room.
2. Save it in \`originals/\` with the **exact key name** from the tables below, e.g. \`originals/product-p2-battery-free-combination.jpg\`.
3. Run \`npm install --no-save sharp\` (once), then \`npm run images\`. Both sizes are written into the right folder. A wrong name is reported and skipped.
4. In \`src/data/assets.mjs\`, set \`sample: false\` for that key and rewrite \`alt\` (and \`altZh\`) to describe your photo.
5. **Project photos only:** also edit \`caption\` / \`captionZh\` in \`JOB_PHOTOS\` (\`src/data/business.mjs\`), e.g. "Keyless upgrade, Tampines HDB".
6. Run \`npm run verify\`, then commit and push. Cloudflare rebuilds the site.

**Safety nets:** a missing product photo falls back to its category sample (no broken image). \`npm test\` fails on a wrong name or size, or a file not listed in \`assets.mjs\`. Preview the gallery with samples locally: \`SHOW_SAMPLE_PROJECTS=1 npm run dev\`.

## Product photos: \`src/assets/img/products/\`
| Lock (price) | Key | Save your original as | Files on the site | Recommended photo | Status |
|---|---|---|---|---|---|
${prodRows.join('\n')}

## Project photos: \`src/assets/img/projects/\`
| Slot | Key | Save your original as | Files on the site | Sample caption (edit for the real job) | Status |
|---|---|---|---|---|---|
${projRows.join('\n')}

## Scene images: \`src/assets/img/samples/\`
| Key | Save your original as | Files on the site | Where it appears | Recommended replacement | Status |
|---|---|---|---|---|---|
${sceneRows.join('\n')}

## Brand images: \`src/assets/img/brand/\`
| Image | File | Size | Where it appears | Status |
|---|---|---|---|---|
| Social share image | \`src/assets/img/${OG_IMAGE.file}\` | ${OG_IMAGE.width}×${OG_IMAGE.height} JPG | ${OG_IMAGE.usedOn}. Shows "Letterbox Locksmith Service" and the UEN over a sample photo | ${OG_IMAGE.sample ? 'Sample background' : 'Real'} |
| Logo icons | favicon.svg, favicon-32.png, apple-touch-icon.png (180), icon-192.png, icon-512.png | 32–512 px | Browser tab, home screen | Letterbox-and-keyhole mark (replace with your official logo if you have one) |
| Header / footer logo | Inline in \`src/lib/layout.mjs\` (\`LOGO\`) | Vector | Every page | Same mark as favicon.svg |
`;
writeFileSync(new URL('../docs/ASSET-GUIDE.md', import.meta.url), md);
console.log('✓ docs/ASSET-GUIDE.md written');
