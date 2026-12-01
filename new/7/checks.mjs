#!/usr/bin/env node
// Quality gate for the built site. Exit code 1 on any error (used by CI).
//   node checks.mjs            check the production build in the project root
//   node checks.mjs preview    check ./preview
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, dirname, resolve, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(fileURLToPath(import.meta.url));
const BASE = process.argv[2] === 'preview' ? join(ROOT, 'preview') : ROOT;
const SKIP = new Set(['node_modules', 'src', 'tests', 'tools', 'deploy', '.git', '.github', 'docs', ...(BASE === ROOT ? ['preview'] : [])]);
const site = JSON.parse(readFileSync(join(ROOT, 'src/data/site.json'), 'utf8'));

const files = [];
(function walk(d) {
  for (const f of readdirSync(d)) {
    if (SKIP.has(f)) continue;
    const p = join(d, f);
    if (statSync(p).isDirectory()) walk(p); else if (f.endsWith('.html')) files.push(p);
  }
})(BASE);

const errors = [], warns = [], titles = new Map();
const err = (f, m) => errors.push(`${relative(ROOT, f)}: ${m}`);
const warn = (f, m) => warns.push(`${relative(ROOT, f)}: ${m}`);
const FORBIDDEN = [[/09:00\s*(–|-|to)\s*21:00/, 'contradicts 24-hour opening'], [/[Pp]ending supplier/, 'placeholder spec text'], [/S\$25[–-]S\$85/, 'wrong price range'], [/from S\$60 —|lock and installation from S\$60/i, 'outdated starting price']];

for (const f of files) {
  const h = readFileSync(f, 'utf8');
  const is404 = f.endsWith('404.html');
  const ids = new Set([...h.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]));
  if (!/<html lang="(en-SG|zh-SG)"/.test(h)) err(f, 'missing <html lang>');
  const title = (h.match(/<title>([^<]*)<\/title>/) || [])[1];
  if (!title) err(f, 'missing <title>');
  else {
    const len = title.replace(/&amp;/g, '&').length;
    if (len > 70) warn(f, `title is ${len} chars (Google shows ~60)`);
    if (titles.has(title)) err(f, `duplicate title with ${titles.get(title)}`); else titles.set(title, relative(ROOT, f));
  }
  const desc = (h.match(/<meta name="description" content="([^"]*)"/) || [])[1];
  if (!desc) err(f, 'missing meta description'); else if (desc.length > 175) warn(f, `description is ${desc.length} chars`);
  if (!is404 && !/<link rel="canonical" href="https:\/\/www\.letterboxlock\.sg\/[^"]*">/.test(h)) err(f, 'missing canonical');
  const h1s = (h.match(/<h1[\s>]/g) || []).length;
  if (h1s !== 1) err(f, `${h1s} <h1> elements (need exactly 1)`);
  for (const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(m[1]); } catch (e) { err(f, 'invalid JSON-LD: ' + e.message); }
  }
  if (/type="module"/.test(h)) err(f, 'module scripts break when opened from file:// — use classic defer scripts');
  for (const [re, why] of FORBIDDEN) if (re.test(h)) err(f, `forbidden text (${why}): ${h.match(re)[0]}`);
  for (const m of h.matchAll(/<img\b[^>]*>/g)) {
    if (!/\salt="/.test(m[0])) err(f, 'img without alt');
    if (!/\swidth="\d+"/.test(m[0]) || !/\sheight="\d+"/.test(m[0])) { if (!/id="lightboxImg"/.test(m[0])) err(f, 'img without width/height (layout shift)'); }
    if (/\ssrc=""/.test(m[0])) err(f, 'img with empty src');
  }
  // internal links + assets
  for (const m of h.matchAll(/\s(?:href|src|data-src)="([^"]+)"/g)) {
    let u = m[1];
    if (/^(https?:|tel:|mailto:|data:|#$)/.test(u)) continue;
    if (u.startsWith('#')) { if (!ids.has(u.slice(1))) err(f, `anchor ${u} has no target`); continue; }
    const [pathPart, hash] = u.split('#');
    let target = pathPart.split('?')[0];
    target = target.startsWith('/') ? join(BASE, target) : resolve(dirname(f), target);
    if (pathPart === '' ) continue;
    if (target.endsWith('/') || (existsSync(target) && statSync(target).isDirectory())) target = join(target, 'index.html');
    if (!existsSync(target)) {
      if (/assets\/img\/(gallery|og-cover)/.test(target)) warn(f, `image not found (copy your photos into assets/img/): ${relative(BASE, target)}`);
      else err(f, `broken link: ${u}`);
      continue;
    }
    if (hash && target.endsWith('.html')) {
      const t = readFileSync(target, 'utf8');
      if (!new RegExp(`\\sid="${hash}"`).test(t)) err(f, `link ${u} points to a missing #${hash}`);
    }
  }
}

// data consistency between visible prices and data
const home = readFileSync(join(BASE, 'index.html'), 'utf8');
for (const x of site.products) if (!home.includes(`S$${x.price}`)) errors.push(`index.html: price for ${x.id} not shown`);

const uniq = a => [...new Set(a)];
if (warns.length) console.warn('⚠ ' + uniq(warns).length + ' warning(s):\n  ' + uniq(warns).slice(0, 40).join('\n  ') + (uniq(warns).length > 40 ? '\n  …' : ''));
if (errors.length) { console.error('✖ ' + errors.length + ' error(s):\n  ' + errors.join('\n  ')); process.exit(1); }
console.log(`✔ ${files.length} pages passed: titles, descriptions, canonicals, one H1, JSON-LD, images, internal links and anchors.`);
