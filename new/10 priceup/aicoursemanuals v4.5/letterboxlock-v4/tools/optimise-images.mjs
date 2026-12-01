#!/usr/bin/env node
/**
 * Turn your own photos into the two web-ready sizes the site uses, in the right folder.
 *   1. Save each photo in originals/ with the image's key as the file name, e.g.
 *        originals/product-p2-battery-free-combination.jpg   (→ src/assets/img/products/)
 *        originals/project-01-hdb-keyless-upgrade.jpg        (→ src/assets/img/projects/)
 *        originals/sample-hdb-letterbox-wall.jpg             (→ src/assets/img/samples/)
 *      All keys are listed in docs/ASSET-GUIDE.md and src/data/assets.mjs.
 *   2. npm install --no-save sharp   (once)
 *   3. npm run images
 * Output: <key>-480.webp and <key>-960.webp, cropped to 4:3, in the image's folder.
 * Unknown names are reported and skipped, so a typo never creates a stray file.
 */
import { readdirSync, existsSync } from 'node:fs';
import { join, parse, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { IMAGES, imageDir } from '../src/data/assets.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
/** @type {any} */
let sharp;
try { sharp = (await import(/* optional dev dependency */ 'sh' + 'arp')).default; } catch { console.error('sharp is not installed. Run `npm install --no-save sharp` first (it is optional, so it is not in package.json).'); process.exit(1); }
const IN = join(ROOT, 'originals');
if (!existsSync(IN)) { console.error('No originals/ folder.'); process.exit(1); }
const files = readdirSync(IN).filter((f) => /\.(jpe?g|png|webp|heic)$/i.test(f));
if (!files.length) console.log('No images in originals/.');
let done = 0;
for (const f of files) {
  const key = parse(f).name.toLowerCase().replace(/[^a-z0-9-]+/g, '-');
  if (!IMAGES[key]) { console.error(`✗ ${f}: "${key}" is not an image key. Use a name from docs/ASSET-GUIDE.md (skipped).`); process.exitCode = 1; continue; }
  const out = join(ROOT, 'src/assets/img', imageDir(key));
  for (const w of IMAGES[key].widths) {
    await sharp(join(IN, f)).rotate().resize(w, Math.round(w * 3 / 4), { fit: 'cover', position: 'attention' }).webp({ quality: 74 }).toFile(join(out, `${key}-${w}.webp`));
  }
  console.log(`✓ ${f} → src/assets/img/${imageDir(key)}/${key}-480.webp, -960.webp`);
  done++;
}
if (done) console.log('Next: in src/data/assets.mjs set sample: false for each replaced image and update its alt text, then run npm run verify.');
