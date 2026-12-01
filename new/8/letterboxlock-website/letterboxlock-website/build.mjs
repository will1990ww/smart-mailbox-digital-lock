#!/usr/bin/env node
/**
 * Static site build. No dependencies (Node 18+).
 *   node build.mjs            → writes ./dist
 * Reads: src/data (single source of truth), src/content (copy), src/templates, src/assets.
 */
import { mkdirSync, writeFileSync, readFileSync, cpSync, rmSync, existsSync, readdirSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, PRODUCTS, PRICING, MRT, TOWNS, JOBS, TOWN_PAGE_MIN_JOBS, jobsInTown } from './src/data/site.mjs';
import { T } from './src/content/strings.mjs';
import { render, ASSET, esc } from './src/templates/layout.mjs';
import * as B from './src/templates/blocks.mjs';
import { pagesEn, productPageEn, townPageEn } from './src/content/pages.en.mjs';
import { pagesZh, productPageZh } from './src/content/pages.zh.mjs';

const ROOT = dirname(fileURLToPath(import.meta.url));
const OUT = join(ROOT, 'dist');
const hash = s => createHash('sha256').update(s).digest('hex').slice(0, 10);

/* ------------------------------------------------------------------ assets */
rmSync(OUT, { recursive: true, force: true });
mkdirSync(join(OUT, 'assets/css'), { recursive: true });
mkdirSync(join(OUT, 'assets/js'), { recursive: true });
cpSync(join(ROOT, 'src/assets/img'), join(OUT, 'assets/img'), { recursive: true });

const css = readFileSync(join(ROOT, 'src/assets/css/site.css'), 'utf8');
const clientData = {
  wa: SITE.whatsapp, phone: SITE.phone, pricing: PRICING, mrt: MRT,
  products: PRODUCTS.map(p => ({ id: p.id, price: p.price, colours: p.colours, img: p.img, en: p.en.name, zh: p.zh.name, enShort: p.en.short, zhShort: p.zh.short })),
};
const jsRaw = readFileSync(join(ROOT, 'src/assets/js/site.js'), 'utf8');
const js = (lang) => `window.__LL__=${JSON.stringify({ ...clientData, waText: T[lang].wa.quote })};\n` + jsRaw;
// One JS file per language keeps the WhatsApp default text correct; both share the same cache-busted logic.
const jsEn = js('en'), jsZh = js('zh');
ASSET.css = hash(css);
writeFileSync(join(OUT, 'assets/css/site.css'), css);
writeFileSync(join(OUT, 'assets/js/site.js'), jsEn);
writeFileSync(join(OUT, 'assets/js/site.zh.js'), jsZh);
ASSET.js = hash(jsEn + jsZh);

/* ------------------------------------------------------------ block router */
const publishedTowns = TOWNS.filter(t => jobsInTown(t.en).length >= TOWN_PAGE_MIN_JOBS);

function productHero(p, lang) {
  const t = T[lang], d = p[lang], z = (en, zh) => (lang === 'zh' ? zh : en), pre = lang === 'zh' ? '/zh' : '';
  return `<section class="sec" style="padding-top:calc(var(--hdr) + 28px)"><div class="wrap split">
  <div class="media" style="aspect-ratio:1"><img src="/assets/img/gallery/${p.img}" alt="${esc(d.name)}" width="800" height="800" fetchpriority="high"></div>
  <div><nav class="crumbs" aria-label="Breadcrumb" style="text-align:left"><ol style="justify-content:flex-start"><li><a href="${pre}/">${t.home}</a></li><li><a href="${pre}/products/">${z('Locks & prices', '锁款与价格')}</a></li><li aria-current="page">${p.id}</li></ol></nav>
    <p class="eyebrow">${p.id}${p.popular ? ' · ' + t.popular : ''}</p><h1>${esc(d.name)}</h1><p class="lead" style="font-size:17px">${esc(d.short)}</p>
    <ul class="stats" style="justify-content:flex-start;gap:12px 36px;margin:22px 0"><li><b>S$${p.price}</b><span>${t.installed}</span></li><li><b>${p.power === 'none' ? t.noBattery : t.battery}</b><span>${t.power}</span></li><li><b>${esc(p.digits ?? '—')}</b><span>${t.digits}</span></li><li><b>${p.colours.map(c => `<span class="sw sw-${c.toLowerCase()}"></span>`).join('')}</b><span>${t.colour}</span></li></ul>
    <p><b style="color:var(--ink);font-weight:500">${z('Best for', '适合')}:</b> ${esc(d.best)}</p>
    <div class="cta-row" style="justify-content:flex-start;margin-top:22px">${B.btn({ label: z('Order this lock', '订购此款'), href: `${pre}/order/?model=${p.id}`, style: 'primary', ev: 'order_product' }, lang, ' btn-wide')}${B.btn({ label: z('Ask about fit', '咨询尺寸'), wa: 'quote', waSuffix: ` (${p.id})`, style: 'ghost', icon: 'wa', ev: 'wa_product' }, lang)}</div>
    <ul class="assure" style="justify-content:flex-start;color:var(--muted)">${t.assure.map(a => `<li>${esc(a)}</li>`).join('')}</ul>
    <p class="updated">${t.updated} <time datetime="${SITE.updated}">${SITE.updated}</time></p></div></div></section>`;
}
function productBody(p, lang) {
  const t = T[lang], d = p[lang], z = (en, zh) => (lang === 'zh' ? zh : en);
  const specs = [[t.price, `S$${p.price} ${z('including installation', '含安装')}`], [t.access, d.access], [t.power, p.power === 'none' ? t.noBattery : t.battery], [t.digits, p.digits ?? '—'], [t.backup, d.backup], [z('Supplied with', '附带'), d.supplied], [t.colour, p.colours.map(c => lang === 'zh' ? { Black: '黑色', White: '白色', Silver: '银色' }[c] : c).join(', ')], [z('Fit, body & cam length', '尺寸、锁身及凸轮长度'), z('Confirmed from your photo, stated in your written quote', '根据您的照片确认，写入书面报价')], [z('Warranty', '保修'), z(`${PRICING.warrantyMonths} months, lock and installation`, `${PRICING.warrantyMonths} 个月，锁和安装`)]];
  return `<section class="sec sec-soft"><div class="wrap"><div class="grid g2">
  <div class="tile" style="cursor:default;background:#fff"><h2 style="font-size:1.3rem">${z('Advantages', '优点')}</h2><ul class="ticks">${d.pros.map(x => `<li>${esc(x)}</li>`).join('')}</ul><h2 style="font-size:1.3rem;margin-top:10px">${z('Consider', '注意')}</h2><ul class="ticks cons">${d.cons.map(x => `<li>${esc(x)}</li>`).join('')}</ul><p class="fine">${esc(d.notFor)}</p></div>
  <div class="tbl-wrap" style="background:#fff"><table class="tbl" style="min-width:0"><caption class="sr-only">${z('Specifications', '规格')}</caption><tbody>${specs.map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</tbody></table></div>
  </div><p class="fine center" style="margin-top:18px">${z('We publish only specifications we can evidence. Anything else is confirmed in your written quote before installation.', '我们只公布有依据的规格，其余在安装前写入书面报价。')}</p></div></section>`;
}

function body(page) {
  const lang = page.lang;
  // Guard: FAQ structured data must always match a visible FAQ. Insert one before "related" if a page forgot it.
  if (page.faqs?.length && !page.blocks.some(b => b.type === 'faq')) {
    const at = page.blocks.findIndex(b => b.type === 'related');
    page.blocks.splice(at < 0 ? page.blocks.length : at, 0, { type: 'faq', h: lang === 'zh' ? '常见问题' : 'FAQ' });
  }
  return page.blocks.map((b, i) => {
    switch (b.type) {
      case 'panel': return B.panel(b, lang, i === 0);
      case 'phead': return B.phead(page, b);
      case 'promise': return B.promise(lang);
      case 'products': return B.products(b, lang);
      case 'compare': return B.compare(b, lang);
      case 'extras': return B.extras(b, lang);
      case 'steps': return B.steps(b, lang);
      case 'tiles': return B.tiles(b, lang);
      case 'split': return B.split(b, lang);
      case 'prose': return B.prose(b, lang);
      case 'table': return B.table(b, lang);
      case 'reviews': return B.reviews(b, lang);
      case 'gallery': return B.gallery(b, lang);
      case 'faq': return B.faq(b, lang, page.faqs || []);
      case 'related': return B.related(b, lang);
      case 'areas': return B.areas(b, lang, publishedTowns.map(t => t.slug));
      case 'band': return B.band(b, lang);
      case 'configurator': return B.configurator(page);
      case 'productHero': return productHero(b.p, lang);
      case 'productBody': return productBody(b.p, lang);
      default: throw new Error(`Unknown block "${b.type}" on ${page.path}`);
    }
  }).join('\n');
}

/* ------------------------------------------------------------------ pages */
const pages = [
  ...pagesEn(), ...PRODUCTS.map(productPageEn),
  ...publishedTowns.map(t => townPageEn(t, jobsInTown(t.en))),
  ...pagesZh(), ...PRODUCTS.map(productPageZh),
];

// Guard rails: unique paths, one H1 source, title/description lengths.
const seen = new Set(), warnings = [];
for (const p of pages) {
  if (seen.has(p.path)) throw new Error('Duplicate path ' + p.path);
  seen.add(p.path);
  if (p.title.length > 70) warnings.push(`title ${p.title.length} chars: ${p.path}`);
  if (p.desc.length > 165) warnings.push(`description ${p.desc.length} chars: ${p.path}`);
}
// hreflang pairs must point both ways
for (const p of pages) if (p.alt && !pages.find(q => q.path === p.alt && q.alt === p.path)) throw new Error(`hreflang mismatch ${p.path} ↔ ${p.alt}`);

for (const p of pages) {
  let html = render(p, body(p));
  if (p.lang === 'zh') html = html.replace(`/assets/js/site.js?v=${ASSET.js}`, `/assets/js/site.zh.js?v=${ASSET.js}`);
  const file = join(OUT, p.path, 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

/* 404 */
writeFileSync(join(OUT, '404.html'), render({ lang: 'en', path: '/404.html', title: 'Page not found | Letterbox Lock Singapore', desc: 'This page does not exist.', noindex: true },
  `<section class="nf"><p class="eyebrow">404</p><h1>This page has moved or doesn’t exist</h1><p class="lead" style="max-width:520px">Try one of these, or WhatsApp us a photo and we’ll help directly.</p>
  <div class="cta-row">${B.btn({ label: 'Locks & prices', href: '/products/', style: 'primary', wide: true }, 'en')}${B.btn({ label: 'WhatsApp us', wa: 'quote', style: 'wa', icon: 'wa', wide: true }, 'en')}</div>
  <p style="margin-top:24px"><a class="link" href="/lost-letterbox-key/">Lost key</a> · <a class="link" href="/letterbox-lock-price/">Price list</a> · <a class="link" href="/zh/">中文</a></p></section>`));

/* --------------------------------------------- pass-through + hosting */
// Anything in src/static/ is copied as-is (e.g. .well-known/, Google/Bing verification files).
if (existsSync(join(ROOT, 'src/static'))) cpSync(join(ROOT, 'src/static'), OUT, { recursive: true });
writeFileSync(join(OUT, '.nojekyll'), '');                                  // GitHub Pages: serve files as-is
writeFileSync(join(OUT, 'CNAME'), new URL(SITE.url).host + '\n');          // GitHub Pages (branch publishing) custom domain

/* ----------------------------------------------------------- SEO files */
const indexable = pages.filter(p => !p.noindex);
const prio = p => p.path === '/' || p.path === '/zh/' ? '1.0' : /order|products\/$|lost|price|digital|no-battery|replacement/.test(p.path) ? '0.9' : p.path.includes('/products/') ? '0.8' : '0.6';
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${indexable.map(p => `  <url><loc>${SITE.url}${p.path}</loc><lastmod>${SITE.updated}</lastmod><priority>${prio(p)}</priority>${p.alt ? `
    <xhtml:link rel="alternate" hreflang="${p.lang === 'en' ? 'en-SG' : 'zh-SG'}" href="${SITE.url}${p.path}"/><xhtml:link rel="alternate" hreflang="${p.lang === 'en' ? 'zh-SG' : 'en-SG'}" href="${SITE.url}${p.alt}"/><xhtml:link rel="alternate" hreflang="x-default" href="${SITE.url}${p.lang === 'en' ? p.path : p.alt}"/>` : ''}</url>`).join('\n')}
</urlset>
`;
writeFileSync(join(OUT, 'sitemap.xml'), sitemap);
writeFileSync(join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /tests/\n\nSitemap: ${SITE.url}/sitemap.xml\n`);

writeFileSync(join(OUT, 'site.webmanifest'), JSON.stringify({ name: SITE.brand, short_name: 'Letterbox Lock', start_url: '/', display: 'standalone', background_color: '#ffffff', theme_color: '#171a20',
  icons: [{ src: '/assets/img/brand/logo-192.png', sizes: '192x192', type: 'image/png' }, { src: '/assets/img/brand/logo-512.png', sizes: '512x512', type: 'image/png' }] }, null, 2));
for (const f of ['favicon.svg', 'favicon-32.png', 'apple-touch-icon.png']) cpSync(join(ROOT, 'src/assets/img/brand', f), join(OUT, f));

// Netlify / Cloudflare Pages
writeFileSync(join(OUT, '_headers'), `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  X-Frame-Options: DENY
  Strict-Transport-Security: max-age=31536000; includeSubDomains

/assets/*
  Cache-Control: public, max-age=31536000, immutable

/*.html
  Cache-Control: public, max-age=0, must-revalidate
`);
// Apache
writeFileSync(join(OUT, '.htaccess'), `# Letterbox Lock Singapore
Options -Indexes
ErrorDocument 404 /404.html
RewriteEngine On
# Force HTTPS + www
RewriteCond %{HTTPS} off [OR]
RewriteCond %{HTTP_HOST} !^www\\. [NC]
RewriteRule ^ https://www.letterboxlock.sg%{REQUEST_URI} [L,R=301]
# Trailing slash on folders
RewriteCond %{REQUEST_FILENAME} !-f
RewriteRule ^(.*[^/])$ /$1/ [L,R=301]
<IfModule mod_headers.c>
  Header always set X-Content-Type-Options "nosniff"
  Header always set Referrer-Policy "strict-origin-when-cross-origin"
  Header always set X-Frame-Options "DENY"
  Header always set Permissions-Policy "camera=(), microphone=(), geolocation=()"
  <FilesMatch "\\.(css|js|webp|jpg|png|svg)$">Header set Cache-Control "public, max-age=31536000, immutable"</FilesMatch>
</IfModule>
<IfModule mod_deflate.c>AddOutputFilterByType DEFLATE text/html text/css application/javascript image/svg+xml application/xml</IfModule>
`);

/* ------------------------------------------------------------------ report */
const count = (dir) => readdirSync(dir).reduce((n, f) => { const p = join(dir, f); return n + (statSync(p).isDirectory() ? count(p) : f === 'index.html' ? 1 : 0); }, 0);
console.log(`✓ Built ${count(OUT)} pages (${pages.filter(p => p.lang === 'en').length} EN, ${pages.filter(p => p.lang === 'zh').length} ZH) → dist/`);
console.log(`✓ Town pages published: ${publishedTowns.length} (gate: ${TOWN_PAGE_MIN_JOBS}+ real jobs per town; ${JOBS.length} jobs recorded)`);
console.log(`✓ Assets: site.css?v=${ASSET.css}, site.js?v=${ASSET.js}`);
console.log('⚠ Owner sign-off: confirm prices in src/data/site.mjs match your current price list before deploying.');
if (warnings.length) console.log('Length warnings:\n  ' + warnings.join('\n  '));
