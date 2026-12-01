#!/usr/bin/env node
/**
 * Whole-site QA. Run after `node build.mjs`:  node tests/check.mjs
 * Errors fail the run (exit 1). Missing gallery/product photos are warnings (they live in your repo).
 */
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PRODUCTS, SITE } from '../src/data/site.mjs';

const DIST = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const files = []; (function walk(d) { for (const f of readdirSync(d)) { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : f.endsWith('.html') && files.push(p); } })(DIST);
let errors = 0, warns = 0; const missing = new Set();
const E = (f, m) => { errors++; console.log(`✗ ${f}: ${m}`); };
const urlOf = f => '/' + relative(DIST, f).replace(/index\.html$/, '').replace(/\\/g, '/');
const all = new Set(files.map(urlOf));
const titles = new Map(), descs = new Map();
const decode = s => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');

for (const f of files) {
  const h = readFileSync(f, 'utf8'), u = urlOf(f), is404 = u === '/404.html';
  const title = (h.match(/<title>(.*?)<\/title>/) || [])[1], desc = (h.match(/<meta name="description" content="(.*?)">/) || [])[1];
  if (!title) E(u, 'missing <title>'); else if (!is404) { if (titles.has(title)) E(u, `duplicate title with ${titles.get(title)}`); titles.set(title, u); }
  if (!desc) E(u, 'missing description'); else if (!is404) { if (descs.has(desc)) E(u, `duplicate description with ${descs.get(desc)}`); descs.set(desc, u); }
  const h1 = (h.match(/<h1[\s>]/g) || []).length; if (h1 !== 1) E(u, `${h1} <h1>`);
  if (!is404 && !h.includes(`<link rel="canonical" href="${SITE.url}${u}">`)) E(u, 'canonical wrong');
  // JSON-LD
  const ld = (h.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/) || [])[1];
  let g = []; try { g = JSON.parse(ld)['@graph']; } catch (e) { E(u, 'JSON-LD invalid'); }
  const faq = g.find(n => n['@type'] === 'FAQPage');
  const visibleQ = [...h.matchAll(/<summary>(.*?)<\/summary>/g)].map(m => decode(m[1]));
  if (faq) { if (faq.mainEntity.length !== visibleQ.length) E(u, `FAQ schema ${faq.mainEntity.length} vs visible ${visibleQ.length}`); else faq.mainEntity.forEach((q, i) => { if (q.name !== visibleQ[i]) E(u, `FAQ #${i + 1} text differs`); }); }
  // Prices in schema = data file
  g.filter(n => n['@type'] === 'Product').forEach(n => { const p = PRODUCTS.find(x => x.id === n.sku); if (!p || n.offers.price !== String(p.price)) E(u, `Product price mismatch ${n.sku}`); });
  // hreflang reciprocity
  for (const m of h.matchAll(/hreflang="(en-SG|zh-SG)" href="([^"]+)"/g)) { const path = m[2].replace(SITE.url, ''); if (!all.has(path)) E(u, `hreflang target missing ${path}`); }
  // Internal links + anchors
  const ids = new Set([...h.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]));
  for (const m of h.matchAll(/href="(\/[^"#?]*)(?:\?[^"#]*)?(#[^"]*)?"/g)) {
    const path = m[1];
    if (/\.(css|js|png|svg|jpg|webp|webmanifest|xml)$/.test(path)) { if (!existsSync(join(DIST, path))) E(u, `asset missing ${path}`); continue; }
    if (!all.has(path) && !all.has(path + '/')) E(u, `broken link ${path}`);
  }
  for (const m of h.matchAll(/href="#([^"]+)"/g)) if (!ids.has(m[1]) && !m[1].startsWith('i-')) E(u, `broken anchor #${m[1]}`);
  const dup = [...h.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]).filter((v, i, a) => a.indexOf(v) !== i); if (dup.length) E(u, `duplicate ids ${[...new Set(dup)]}`);
  // Images: alt + dimensions; photo existence
  for (const m of h.matchAll(/<img\b[^>]*>/g)) { const t = m[0]; if (!/\balt="/.test(t) || !/\bwidth="\d+"/.test(t) || !/\bheight="\d+"/.test(t)) E(u, 'img missing alt/width/height'); const s = (t.match(/src="([^"]+)"/) || [])[1]; if (s && s.startsWith('/') && !existsSync(join(DIST, s))) missing.add(s); }
  // Security / privacy
  for (const m of h.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)) if (!/rel="[^"]*noopener/.test(m[0])) E(u, 'target=_blank without noopener');
  if (/wa\.me\/[^"]*(Blk|%23\d)/i.test(h)) E(u, 'address in static WhatsApp link');
  const tels = new Set([...h.matchAll(/href="tel:([^"]+)"/g)].map(m => m[1])); if (tels.size > 1 || (tels.size && !tels.has(SITE.phone))) E(u, 'inconsistent tel links');
  // Price consistency: any "S$NN" next to a product id in visible text must match the data
  for (const p of PRODUCTS) { const re = new RegExp(`${p.id} · [^<(]*\\(S\\$(\\d+)\\)`, 'g'); for (const m of h.matchAll(re)) if (+m[1] !== p.price) E(u, `${p.id} shows S$${m[1]} but data says S$${p.price}`); }
}
// sitemap
const sm = readFileSync(join(DIST, 'sitemap.xml'), 'utf8'); const locs = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1].replace(SITE.url, ''));
for (const l of locs) if (!all.has(l)) E('sitemap', `URL not built: ${l}`);
for (const u of all) if (u !== '/404.html' && !locs.includes(u)) E('sitemap', `page missing from sitemap: ${u}`);
if (missing.size) { warns++; console.log(`! ${missing.size} photo files not in dist (copy your existing assets/img/gallery/ into src/assets/img/gallery/): ${[...missing].slice(0, 5).join(', ')}${missing.size > 5 ? ', …' : ''}`); }
try { new Function(readFileSync(join(DIST, 'assets/js/site.js'), 'utf8')); } catch (e) { E('site.js', 'syntax error ' + e.message); }
console.log(`\n${errors ? '✗' : '✓'} ${files.length} pages checked · ${errors} error(s) · ${warns} warning(s)`);
process.exit(errors ? 1 : 0);
