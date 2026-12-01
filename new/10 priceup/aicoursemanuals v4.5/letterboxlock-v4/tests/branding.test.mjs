/** Business identity: registered name "Letterbox Locksmith Service" and UEN 53231990A on every page. Run: npm test */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, CLAIMS } from '../src/data/business.mjs';

const DIST = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
/** @type {string[]} */
const files = []; (function walk(d) { for (const f of readdirSync(d)) { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : f.endsWith('.html') && files.push(p); } })(DIST);
const html = Object.fromEntries(files.map((f) => ['/' + relative(DIST, f).replace(/\\/g, '/').replace(/index\.html$/, ''), readFileSync(f, 'utf8')]));
const pages = Object.entries(html).filter(([u]) => u !== '/404.html');
/** @param {string} h */
const visible = (h) => h.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<head>[\s\S]*?<\/head>/, ' ').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ');

test('business data: registered name and UEN are set and approved', () => {
  assert.equal(SITE.name, 'Letterbox Locksmith Service');
  assert.equal(SITE.legalName, 'Letterbox Locksmith Service');
  assert.match(SITE.uen, /^\d{8}[A-Z]$/, 'UEN has the 9-character business format');
  assert.equal(SITE.uen, '53231990A');
  assert.equal(CLAIMS.registration.approved, true);
});

test('header: the registered name is the main brand on every page (EN and 中文)', () => {
  for (const [u, h] of Object.entries(html)) {
    const header = h.slice(h.indexOf('<header class="site-header"'), h.indexOf('</header>'));
    assert.ok(header.includes(`<strong>${SITE.name}</strong>`), `${u}: header shows ${SITE.name}`);
    assert.ok(/<a class="brand" href="\/(zh\/)?"/.test(header), `${u}: brand links home`);
  }
});

test('footer: registered name and UEN on every page', () => {
  for (const [u, h] of Object.entries(html)) {
    const footer = h.slice(h.indexOf('<footer'), h.indexOf('</footer>'));
    assert.ok(footer.includes(`<strong>${SITE.name}</strong>`), `${u}: footer brand block shows the name`);
    assert.match(footer, new RegExp(`<p class="uen">[^<]*<span lang="en">UEN ${SITE.uen}</span></p>`), `${u}: footer registration line shows the UEN`);
    assert.ok(footer.includes(`© ${SITE.updated.slice(0, 4)} ${SITE.legalName} (UEN ${SITE.uen})`), `${u}: copyright line`);
  }
});

test('structured data: Locksmith name, legalName and UEN identifier; social tags use the new name', () => {
  for (const [u, h] of pages) {
    const g = JSON.parse(h.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];
    const biz = g.find((n) => n['@type'] === 'Locksmith');
    assert.equal(biz.name, SITE.name, `${u} name`); assert.equal(biz.legalName, SITE.legalName, `${u} legalName`);
    assert.deepEqual(biz.identifier, { '@type': 'PropertyValue', propertyID: 'UEN', value: SITE.uen }, `${u} UEN identifier`);
    assert.equal(g.find((n) => n['@type'] === 'WebSite').name, SITE.name);
    assert.ok(h.includes(`<meta property="og:site_name" content="${SITE.name}">`), `${u} og:site_name`);
  }
  const manifest = JSON.parse(readFileSync(join(DIST, 'site.webmanifest'), 'utf8'));
  assert.equal(manifest.name, SITE.name); assert.ok(manifest.short_name.length <= 12, 'manifest short_name ≤ 12 characters');
});

test('about, terms, privacy and warranty name the registered business and UEN in the page text', () => {
  for (const u of ['/about/', '/terms/', '/privacy-policy/', '/warranty/']) {
    const t = visible(html[u]);
    const main = t.slice(0, t.indexOf('Registered business in Singapore'));
    assert.ok(main.includes(SITE.legalName) && main.includes(SITE.uen), `${u}: name and UEN in the main content`);
  }
  for (const u of ['/warranty/', '/terms/', '/cancellation/', '/privacy-policy/']) assert.match(html[u], new RegExp(`<title>[^<]*\\| ${SITE.name}</title>`), `${u} title ends with the business name`);
});

test('hero shows the UEN trust chip and ratings (EN and 中文)', () => {
  for (const u of ['/', '/zh/']) {
    const hero = html[u].slice(html[u].indexOf('class="hero"'), html[u].indexOf('id="products"'));
    assert.ok(hero.includes(`UEN ${SITE.uen}`), `${u}: UEN in hero`);
    assert.ok(hero.includes(`<strong>${CLAIMS.ratings.google.value}</strong> Google`) && hero.includes(`<strong>${CLAIMS.ratings.carousell.value}</strong> Carousell`), `${u}: approved ratings in hero`);
  }
});

test('old website name no longer appears as a brand in visible text', () => {
  for (const [u, h] of Object.entries(html)) assert.ok(!visible(h).includes(SITE.formerName), `${u}: "${SITE.formerName}" still visible`);
});
