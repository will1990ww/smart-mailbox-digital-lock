/** Photo folders: products/ (9 locks), projects/ (job gallery), samples/ (scenes). Run: npm test */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync, openSync, readSync, closeSync } from 'node:fs';
import { IMAGES, imageDir } from '../src/data/assets.mjs';
import { PRODUCTS, CATEGORIES } from '../src/data/catalog.mjs';
import { JOB_PHOTOS } from '../src/data/business.mjs';
import { productCard, jobGallery, hasImage } from '../src/lib/html.mjs';

const IMG = new URL('../src/assets/img/', import.meta.url);
const DIST = new URL('../dist/', import.meta.url);

/** Width and height of a WebP file (VP8, VP8L or VP8X), read from its header. @param {URL} file */
function webpSize(file) {
  const fd = openSync(file, 'r'), b = Buffer.alloc(30); readSync(fd, b, 0, 30, 0); closeSync(fd);
  assert.equal(b.toString('ascii', 0, 4), 'RIFF'); assert.equal(b.toString('ascii', 8, 12), 'WEBP', `${file.pathname} is a WebP file`);
  const kind = b.toString('ascii', 12, 16);
  if (kind === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
  if (kind === 'VP8L') { const n = b.readUInt32LE(21); return [(n & 0x3fff) + 1, ((n >> 14) & 0x3fff) + 1]; }
  if (kind === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
  throw new Error(`Unknown WebP chunk ${kind}`);
}

test('every image in assets.mjs exists in its folder at the right size (4:3)', () => {
  for (const [key, im] of Object.entries(IMAGES)) for (const w of im.widths) {
    const f = new URL(`${imageDir(key)}/${key}-${w}.webp`, IMG);
    assert.ok(existsSync(f), `missing src/assets/img/${imageDir(key)}/${key}-${w}.webp`);
    assert.deepEqual(webpSize(f), [w, Math.round(w * 3 / 4)], `${key}-${w}.webp must be ${w}×${Math.round(w * 3 / 4)}`);
    assert.ok(im.alt.length >= 8 && (im.altZh || '').length >= 4, `${key}: English and Chinese alt text`);
  }
});

test('no stray or misnamed files in products/, projects/ or samples/', () => {
  for (const dir of ['products', 'projects', 'samples']) for (const f of readdirSync(new URL(`${dir}/`, IMG))) {
    const m = f.match(/^([a-z0-9-]+)-(\d+)\.webp$/);
    assert.ok(m && IMAGES[m[1]] && imageDir(m[1]) === dir && IMAGES[m[1]].widths.includes(+m[2]),
      `src/assets/img/${dir}/${f} is not a listed image. Use a key from docs/ASSET-GUIDE.md (e.g. product-p2-battery-free-combination-960.webp)`);
  }
});

test('products/: each of the 9 locks has its own photo, used on its card in both languages', () => {
  const seen = new Set();
  for (const p of PRODUCTS) {
    assert.ok(p.photo && IMAGES[p.photo] && imageDir(p.photo) === 'products', `${p.id} has a photo in products/`);
    assert.ok(p.photo.startsWith(`product-${p.id.toLowerCase()}-`), `${p.id} photo key starts with product-${p.id.toLowerCase()}-`);
    assert.ok(!seen.has(p.photo), `${p.id} photo is not shared`); seen.add(p.photo);
  }
  for (const page of ['index.html', 'zh/index.html', 'products/index.html', 'zh/products/index.html']) {
    const h = readFileSync(new URL(page, DIST), 'utf8');
    for (const p of PRODUCTS) {
      const card = h.slice(h.indexOf(`<article class="card product" id="${p.id}"`), h.indexOf('</article>', h.indexOf(`id="${p.id}"`)));
      assert.ok(card.includes(`/assets/img/products/${p.photo}-480.webp`), `${page}: ${p.id} card shows ${p.photo}`);
    }
  }
});

test('products/: a missing product photo falls back to the category sample (never a broken image)', () => {
  const p = { ...PRODUCTS.find((x) => x.id === 'P2'), photo: 'product-p2-does-not-exist' };
  assert.equal(hasImage(p.photo), false);
  const html = productCard(p);
  assert.ok(html.includes(`/assets/img/samples/${CATEGORIES[p.cat].image}-480.webp`), 'falls back to the category image');
  assert.ok(html.includes('Sample photo'), 'fallback still carries its sample label');
});

test('projects/: sample job photos are never published; real ones are, with captions', () => {
  assert.equal(JOB_PHOTOS.length, 8);
  for (const j of JOB_PHOTOS) assert.ok(IMAGES[j.image] && imageDir(j.image) === 'projects' && j.caption && j.captionZh, `${j.image} listed in projects/ with EN and ZH captions`);
  const live = JOB_PHOTOS.filter((j) => !IMAGES[j.image].sample);
  for (const page of ['index.html', 'zh/index.html']) {
    const h = readFileSync(new URL(page, DIST), 'utf8');
    for (const j of JOB_PHOTOS) assert.equal(h.includes(`/projects/${j.image}-`), live.includes(j), `${page}: ${j.image} published only if real`);
  }
  // Preview shows all 8 with sample labels; switching one to real publishes exactly that one, unlabelled.
  const preview = jobGallery({ preview: true });
  assert.equal((preview.match(/class="gallery-item"/g) || []).length, 8);
  assert.equal((preview.match(/sample-tag">Sample photo/g) || []).length, 8 - live.length);
  const key = JOB_PHOTOS[0].image, was = IMAGES[key].sample;
  try {
    IMAGES[key].sample = false;
    const g = jobGallery({ lang: 'zh', preview: false });
    assert.ok(g.includes(`/projects/${key}-480.webp`) && g.includes(JOB_PHOTOS[0].captionZh) && g.includes('近期案例'), 'real photo published with Chinese caption');
    assert.ok(!g.includes(`/projects/${JOB_PHOTOS[1].image}-`), 'other samples stay hidden');
  } finally { IMAGES[key].sample = was; }
});
