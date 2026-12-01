#!/usr/bin/env node
/** Lists everything that must be approved or configured before launch. Exits 1 while blockers remain. */
import { CLAIMS, JOB_PHOTOS } from '../src/data/business.mjs';
import { IMAGES, imageDir } from '../src/data/assets.mjs';

/** @type {string[]} */
const blockers = [], todo = [];
for (const [k, c] of Object.entries(CLAIMS)) if (!c.approved) blockers.push(`Approve claim "${k}" in src/data/business.mjs${c.text ? `: “${c.text}”` : ''} (source: ${c.source})`);
for (const dir of ['products', 'samples']) {
  const left = Object.keys(IMAGES).filter((k) => imageDir(k) === dir && IMAGES[k].sample);
  if (left.length) todo.push(`Replace ${left.length} sample image(s) in src/assets/img/${dir}/: ${left.join(', ')} (docs/ASSET-GUIDE.md)`);
}
const live = JOB_PHOTOS.filter((j) => IMAGES[j.image] && !IMAGES[j.image].sample).length;
if (!live) todo.push(`Optional: replace project photos in src/assets/img/projects/ to show the "Recent jobs" gallery (0 of ${JOB_PHOTOS.length} published)`);
const env = process.env;
for (const [k, why] of [['GA4_ID', 'analytics'], ['GOOGLE_SITE_VERIFICATION', 'Search Console HTML-tag verification (not needed if you verify by DNS)']])
  if (!env[k]) todo.push(`Build variable ${k} not set here (${why}). Set it in Cloudflare → Workers & Pages → letterboxlock-sg → Settings → Build → Variables and secrets`);

console.log(blockers.length ? `✗ ${blockers.length} blocker(s):` : '✓ No blockers');
blockers.forEach((b) => console.log('  - ' + b));
if (todo.length) { console.log(`\n${todo.length} other item(s):`); todo.forEach((t) => console.log('  - ' + t)); }
process.exitCode = blockers.length ? 1 : 0;
