/** Static checks on the built site (dist/). Run: npm test */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE } from '../src/data/business.mjs';
import { PRODUCTS } from '../src/data/catalog.mjs';
import { IMAGES } from '../src/data/assets.mjs';
import { REDIRECTS, LANG_PAIRS } from '../src/content/pages.mjs';

const DIST = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const files = []; (function walk(d) { for (const f of readdirSync(d)) { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : f.endsWith('.html') && files.push(p); } })(DIST);
const url = (f) => '/' + relative(DIST, f).replace(/\\/g, '/').replace(/index\.html$/, '');
const html = Object.fromEntries(files.map((f) => [url(f), readFileSync(f, 'utf8')]));
const isRedirect = (u) => u in REDIRECTS;
const pages = Object.entries(html).filter(([u]) => u !== '/404.html' && !isRedirect(u));
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const textOf = (h) => decode(h.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' '));

test('unique titles (≤ 65) and descriptions (≤ 160) on every page', () => {
  const t = new Map(), d = new Map();
  for (const [u, h] of pages) {
    const title = decode((h.match(/<title>([^<]*)<\/title>/) || [])[1] || ''), desc = decode((h.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '');
    assert.ok(title && title.length <= 65, `${u} title "${title}" (${title.length})`);
    const min = u.startsWith('/zh/') ? 35 : 70; // Chinese characters carry more meaning each
    assert.ok(desc.length >= min && desc.length <= 160, `${u} description length ${desc.length}`);
    assert.ok(!t.has(title), `duplicate title ${u} & ${t.get(title)}`); t.set(title, u);
    assert.ok(!d.has(desc), `duplicate description ${u} & ${d.get(desc)}`); d.set(desc, u);
  }
});

test('exactly one h1 and no skipped heading levels', () => {
  for (const [u, h] of pages) {
    assert.equal((h.match(/<h1[\s>]/g) || []).length, 1, `${u} h1 count`);
    const levels = [...h.replace(/<footer[\s\S]*<\/footer>/, '').matchAll(/<h([1-6])[\s>]/g)].map((m) => +m[1]);
    for (let i = 1; i < levels.length; i++) assert.ok(levels[i] <= levels[i - 1] + 1, `${u}: h${levels[i - 1]} → h${levels[i]}`);
  }
});

test('canonical, lang, viewport, Open Graph and CSP on every page', () => {
  for (const [u, h] of pages) {
    assert.ok(h.includes(`<link rel="canonical" href="${SITE.url}${u}">`), `${u} canonical`);
    assert.match(h, /<html lang="(en|zh)-SG"/, `${u} lang`);
    assert.match(h, /name="viewport"/, `${u} viewport`);
    for (const p of ['og:title', 'og:description', 'og:image', 'og:url']) assert.ok(h.includes(`property="${p}"`), `${u} ${p}`);
    assert.match(h, /http-equiv="Content-Security-Policy"/, `${u} CSP`);
  }
});

test('hreflang pairs are reciprocal', () => {
  for (const [u, h] of pages) for (const m of h.matchAll(/hreflang="([a-z-A-Z]+)" href="([^"]+)"/g)) {
    const target = m[2].replace(SITE.url, '');
    assert.ok(html[target], `${u} hreflang → missing ${target}`);
    assert.ok(html[target].includes(`href="${SITE.url}${u}"`), `${target} does not link back to ${u}`);
  }
});

test('structured data parses, matches visible content, and invents nothing', () => {
  for (const [u, h] of pages) {
    const raw = (h.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/) || [])[1];
    assert.ok(raw, `${u} has JSON-LD`);
    const g = JSON.parse(raw)['@graph'], text = textOf(h);
    assert.ok(!raw.includes('aggregateRating') && !raw.includes('"review"'), `${u}: no self-served review/rating markup`);
    assert.ok(!raw.includes('availability'), `${u}: no stock claims`);
    for (const n of g.filter((x) => x['@type'] === 'Product')) {
      const p = PRODUCTS.find((x) => x.id === n.sku);
      assert.equal(n.offers.price, String(p.price), `${u} ${n.sku} price`);
      assert.ok(text.includes(`S$${p.price}`), `${u}: Product ${n.sku} price must be visible`);
      assert.ok(h.includes(`id="${p.id}"`), `${u}: Product ${n.sku} card must be on the page`);
    }
    const faq = g.find((x) => x['@type'] === 'FAQPage');
    if (faq) {
      const shown = [...h.matchAll(/<summary>([\s\S]*?)<\/summary>/g)].map((m) => decode(m[1]));
      for (const q of faq.mainEntity) assert.ok(shown.includes(q.name), `${u}: FAQ "${q.name}" not visible`);
    }
  }
});

test('internal links, anchors and assets resolve', () => {
  for (const [u, h] of Object.entries(html)) {
    for (const m of h.matchAll(/(?:href|src)="(\/[^"#?]*)(?:\?[^"#]*)?(?:#([^"]*))?"/g)) {
      const [, path, hash] = m;
      if (/\.[a-z0-9]+$/i.test(path)) { assert.ok(existsSync(join(DIST, path)), `${u}: missing file ${path}`); continue; }
      assert.ok(html[path], `${u}: broken link ${path}`);
      if (hash && !isRedirect(path)) assert.ok(new RegExp(`id="${hash}"`).test(html[path]), `${u}: missing anchor ${path}#${hash}`);
    }
    for (const m of h.matchAll(/href="#([^"]+)"/g)) assert.ok(new RegExp(`id="${m[1]}"`).test(h), `${u}: missing anchor #${m[1]}`);
    for (const m of h.matchAll(/srcset="([^"]+)"/g)) for (const part of m[1].split(',')) assert.ok(existsSync(join(DIST, part.trim().split(' ')[0])), `${u}: srcset missing ${part}`);
  }
});

test('_redirects: every old URL (with and without slash) 301s to a live page', () => {
  const rules = readFileSync(join(DIST, '_redirects'), 'utf8').split('\n').filter((l) => l.trim() && !l.startsWith('#')).map((l) => l.trim().split(/\s+/));
  for (const [from, to] of Object.entries(REDIRECTS)) {
    for (const src of [from, from.replace(/\/$/, '')]) {
      const r = rules.find(([s]) => s === src);
      assert.ok(r, `${src} has a redirect rule`);
      assert.equal(r[1], to); assert.equal(r[2], '301', `${src} is permanent`);
    }
    assert.ok(html[to], `${from} → ${to} target page exists`);
    assert.ok(!html[from], `${from} is not also a page`);
  }
  assert.ok(rules.length <= 2000, 'within Cloudflare static redirect limit');
});

test('images have alt text and dimensions; sample photos are labelled', () => {
  for (const [u, h] of pages) for (const m of h.matchAll(/<figure class="pic[^"]*">([\s\S]*?)<\/figure>/g)) {
    const img = m[1].match(/<img [^>]*>/)[0];
    assert.match(img, /alt="[^"]{8,}"/, `${u} alt`); assert.match(img, /width="\d+" height="\d+"/, `${u} dimensions`);
    const key = (img.match(/\/assets\/img\/(?:samples|products|projects)\/([a-z0-9-]+)-\d+\.webp/) || [])[1];
    assert.ok(key && IMAGES[key], `${u}: image ${key} is listed in assets.mjs`);
    if (IMAGES[key].sample) assert.match(m[1], u.startsWith('/zh/') ? /<figcaption class="sample-tag">示例图片<\/figcaption>/ : /<figcaption class="sample-tag">Sample photo<\/figcaption>/, `${u}: sample image must carry a visible label in the page language`);
  }
  for (const [u, h] of pages) for (const m of h.matchAll(/<img [^>]*>/g)) assert.match(m[0], /alt="/, `${u} img alt`);
});

test('forms: every control has a label; contact links are correct', () => {
  for (const [u, h] of pages) {
    for (const m of h.matchAll(/<(input|select|textarea) [^>]*id="([^"]+)"/g)) assert.ok(h.includes(`for="${m[2]}"`), `${u}: #${m[2]} has no label`);
    for (const m of h.matchAll(/href="tel:([^"]+)"/g)) assert.equal(m[1], SITE.phone, `${u} tel`);
    for (const m of h.matchAll(/href="https:\/\/wa\.me\/(\d+)/g)) assert.equal(m[1], SITE.whatsapp, `${u} WhatsApp number`);
    for (const m of h.matchAll(/<a [^>]*target="_blank"[^>]*>/g)) assert.match(m[0], /rel="noopener"/, `${u} noopener`);
  }
});

test('honesty: no unsupported superlatives, ranking or guarantee claims', () => {
  const banned = [/\bbest\b(?! (offer|value|for|choice))/i, /\bno\.? ?1\b/i, /#1\b/, /\bnumber one\b/i, /\bguarantee(d)? (first|top|rank)/i, /\b24\/7\b/, /\bcertified\b/i, /\baward/i, /\bcheapest\b/i, /\bfastest\b/i];
  for (const [u, h] of pages) {
    const text = textOf(h.replace(/<blockquote[\s\S]*?<\/blockquote>/g, ''));
    for (const re of banned) assert.ok(!re.test(text), `${u}: banned phrase ${re}`);
  }
});

test('no inline scripts or styles (CSP-compatible)', () => {
  for (const [u, h] of Object.entries(html)) {
    for (const m of h.matchAll(/<script(?![^>]*\bsrc=)([^>]*)>/g)) assert.match(m[1], /type="application\/(ld\+)?json"/, `${u}: inline executable script`);
    assert.ok(!/\sstyle="/.test(h) && !/\son[a-z]+="/.test(h), `${u}: inline style or event handler`);
  }
});

test('sitemap lists every page once and nothing else; robots allows crawling', () => {
  const locs = [...readFileSync(join(DIST, 'sitemap.xml'), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(SITE.url, ''));
  assert.deepEqual([...locs].sort(), pages.map(([u]) => u).sort());
  assert.equal(new Set(locs).size, locs.length);
  const robots = readFileSync(join(DIST, 'robots.txt'), 'utf8');
  assert.match(robots, /Allow: \//); assert.ok(!/Disallow: \/\s*$/m.test(robots)); assert.match(robots, /Sitemap: https:\/\/www\.letterboxlock\.sg\/sitemap\.xml/);
});

test('Cloudflare files: wrangler.jsonc, _headers, 404; no GitHub Pages or Render leftovers', () => {
  const ROOT = join(DIST, '..');
  const cfg = JSON.parse(readFileSync(join(ROOT, 'wrangler.jsonc'), 'utf8').replace(/^\s*\/\/.*$/gm, ''));
  assert.equal(cfg.assets.directory, './dist'); assert.equal(cfg.assets.not_found_handling, '404-page'); assert.equal(cfg.assets.html_handling, 'auto-trailing-slash');
  assert.ok(!cfg.main, 'assets-only: no Worker script runs per request');
  const hdr = readFileSync(join(DIST, '_headers'), 'utf8');
  for (const h of ['Content-Security-Policy:', "frame-ancestors 'none'", 'X-Content-Type-Options: nosniff', 'Referrer-Policy:', 'Strict-Transport-Security:']) assert.ok(hdr.includes(h), `_headers has ${h}`);
  const rules = hdr.split('\n').filter((l) => /^\//.test(l)).map((l) => l.trim());
  assert.ok(!rules.includes('/assets/*'), 'no broad /assets/* rule overlapping the per-folder cache rules');
  assert.ok(rules.length <= 100, 'within Cloudflare header rule limit');
  assert.ok(html['/404.html'].includes('noindex'));
  for (const f of ['.nojekyll', 'CNAME']) assert.ok(!existsSync(join(DIST, f)), `${f} not needed on Cloudflare`);
  for (const f of ['render.yaml', '.github/workflows/pages.yml']) assert.ok(!existsSync(join(ROOT, f)), `${f} removed`);
});

test('products appear right after the hero on the homepage (English and Chinese)', () => {
  for (const u of ['/', '/zh/']) {
  const h = html[u], hero = h.indexOf('class="hero"'), products = h.indexOf('id="products"'), first = h.indexOf('class="card product"');
  const next = Math.min(...['id="services"', 'id="how"', 'id="reviews"', 'id="faq"'].map((s) => h.indexOf(s)).filter((i) => i > 0));
  assert.ok(hero > 0 && products > hero && first > products && first < next, 'products section is the first section after the hero');
  assert.equal((h.match(/class="card product"/g) || []).length, PRODUCTS.length);
  }
});

test('quote form is honest: never claims to have sent anything', () => {
  for (const u of ['/quote/', '/zh/quote/']) {
    const h = html[u];
    assert.ok(h.includes('data-quote') && h.includes('data-quote-config'), `${u} form + config`);
    assert.ok(!/(thank you for your enquiry|we have received|submitted successfully|已收到您的)/i.test(textOf(h)), `${u}: no fake success`);
    const cfg = JSON.parse(h.match(/data-quote-config>([^<]+)</)[1]);
    for (const p of PRODUCTS) assert.equal(cfg.prices[p.id], p.price, `${u} ${p.id} price in estimate config`);
  }
  assert.match(textOf(html['/quote/']), /We receive it only when you press Send in WhatsApp/);
  assert.match(textOf(html['/zh/quote/']), /按“发送”后我们才会收到/);
});

test('Chinese pages: each has an English pair, a working language switch and Chinese navigation and footer', () => {
  const zhPages = pages.filter(([u]) => u.startsWith('/zh/'));
  assert.ok(zhPages.length >= 6, `at least 6 Chinese pages (found ${zhPages.length})`);
  for (const [en, zh] of Object.entries(LANG_PAIRS)) {
    assert.ok(html[en] && html[zh], `pair ${en} ↔ ${zh} built`);
    assert.match(html[zh], /<html lang="zh-SG"/, `${zh} lang`);
    assert.ok(html[en].includes(`class="nav-zh"><a href="${zh}"`), `${en}: 中文 switch goes to ${zh}`);
    assert.ok(html[zh].includes(`class="nav-zh"><a href="${en}"`), `${zh}: English switch goes to ${en}`);
  }
  for (const [u, h] of zhPages) {
    const foot = h.slice(h.indexOf('<footer'), h.indexOf('</footer>'));
    assert.ok(/锁款|服务|帮助/.test(foot) && !/>Services</.test(foot), `${u}: footer is in Chinese`);
    assert.ok(!/href="\/zh\/#/.test(h), `${u}: no links to removed homepage anchors`);
    assert.ok(h.includes('href="/zh/quote/" data-ev="quote_click"'), `${u}: mobile bar Quote goes to the Chinese quote page`);
    const body = textOf(h.slice(h.indexOf('<main'), h.indexOf('</main>')).replace(/<blockquote[\s\S]*?<\/blockquote>/g, '').replace(/<[^>]+lang="en"[^>]*>[^<]*</g, '<'));
    const han = (body.match(/[\u4e00-\u9fff]/g) || []).length, latinWords = (body.match(/\b[a-zA-Z]{4,}\b/g) || []).filter((w) => !['WhatsApp', 'PayNow', 'Google', 'Carousell', 'MCST'].includes(w)).length;
    assert.ok(han > 200 && latinWords < 25, `${u}: main content is Chinese (${han} Chinese characters, ${latinWords} English words)`);
  }
});

test('sitemap carries hreflang alternates for every language pair', () => {
  const xml = readFileSync(join(DIST, 'sitemap.xml'), 'utf8');
  assert.match(xml, /xmlns:xhtml="http:\/\/www\.w3\.org\/1999\/xhtml"/);
  for (const [en, zh] of Object.entries(LANG_PAIRS)) for (const loc of [en, zh]) {
    const block = xml.slice(xml.indexOf(`<loc>${SITE.url}${loc}</loc>`), xml.indexOf('</url>', xml.indexOf(`<loc>${SITE.url}${loc}</loc>`)));
    assert.ok(block.includes(`hreflang="en-SG" href="${SITE.url}${en}"`) && block.includes(`hreflang="zh-SG" href="${SITE.url}${zh}"`), `${loc} sitemap alternates`);
  }
});

test('problem guides: distinct pages, linked from the hub and from related service pages', () => {
  const guides = ['/guides/superglued-letterbox-lock/', '/guides/broken-key-stuck-in-letterbox-lock/', '/guides/letterbox-lock-cam-size/', '/guides/clockwise-or-anticlockwise-letterbox-lock/', '/guides/how-to-change-letterbox-lock/'];
  for (const g of guides) {
    assert.ok(html[g], `${g} exists`);
    assert.ok(html['/guides/'].includes(`href="${g}"`), `${g} linked from the /guides/ hub`);
    const inbound = pages.filter(([u, h]) => u !== g && u !== '/guides/' && h.includes(`href="${g}"`)).length;
    assert.ok(inbound >= 2, `${g} has ${inbound} inbound links besides the hub (needs 2+)`);
    assert.ok(textOf(html[g]).split(' ').length > 300, `${g} has substantial content`);
  }
  // No near-duplicates: main text of any two guides shares less than 40% of its 5-word phrases.
  const shingles = (h) => { const w = textOf(h.slice(h.indexOf('<main'), h.indexOf('</main>'))).toLowerCase().split(/\s+/); const s = new Set(); for (let i = 0; i + 5 <= w.length; i++) s.add(w.slice(i, i + 5).join(' ')); return s; };
  for (let i = 0; i < guides.length; i++) for (let j = i + 1; j < guides.length; j++) {
    const a = shingles(html[guides[i]]), b = shingles(html[guides[j]]);
    const shared = [...a].filter((x) => b.has(x)).length / Math.min(a.size, b.size);
    assert.ok(shared < 0.4, `${guides[i]} vs ${guides[j]}: ${(shared * 100).toFixed(0)}% shared phrases`);
  }
});

test('live-site URLs are preserved or redirected', () => {
  for (const u of ['/', '/products/', '/letterbox-lock-price/', '/letterbox-lock-replacement/', '/letterbox-lock-installation/', '/digital-letterbox-lock/', '/no-battery-letterbox-lock/', '/24-hour-letterbox-locksmith/', '/lost-letterbox-key/', '/hdb-letterbox-lock/', '/bto-letterbox-lock/', '/condo-mailbox-lock/', '/mailbox-lock-replacement/', '/group-letterbox-lock-replacement/', '/compatibility-guide/', '/repair-or-replace/', '/about/', '/warranty/', '/terms/', '/cancellation/', '/privacy-policy/', '/zh/', '/guides/how-to-change-letterbox-lock/', '/guides/digital-vs-combination-letterbox-lock/', '/interior-designers-developers/'])
    assert.ok(html[u] || REDIRECTS[u], `${u} is a page or a redirect`);
});
