/** Page shell: <head> (SEO, social, structured data, CSP), header, footer, mobile contact bar. */
import { SITE, CLAIMS, EXTRAS, BULK } from '../data/business.mjs';
import { PRODUCTS, priceRange } from '../data/catalog.mjs';
import { OG_IMAGE } from '../data/assets.mjs';
import { esc, btnWa, icon, WA_DEFAULT, WA_DEFAULT_ZH, waLink, claim, quotePath } from './html.mjs';

export const ASSET = { css: '', js: '' };     // content hashes, set by build.mjs
export const ENV = { ga4: '', gsc: '', bing: '' }; // build-time settings (Cloudflare build variables)

const abs = (p) => SITE.url + p;

/** Brand mark (inline SVG, so it needs no extra request): a letterbox with a keyhole. Decorative: the name is text. */
export const LOGO = '<svg class="logo" viewBox="0 0 40 40" aria-hidden="true" focusable="false"><rect width="40" height="40" rx="10" fill="#0f3d3e"/><rect x="8" y="11" width="24" height="19" rx="3" fill="none" stroke="#fff" stroke-width="2.4"/><rect x="12" y="15" width="11" height="2.6" rx="1.3" fill="#fff"/><circle cx="25" cy="23" r="2.6" fill="#f5b400"/><path d="M24.1 24.6h1.8l.6 3.2h-3z" fill="#f5b400"/></svg>';

const NAV = [
  ['Locks & prices', '/products/'], ['Replacement', '/letterbox-lock-replacement/'], ['Repair', '/repair-or-replace/'],
  ['Lost key', '/lost-letterbox-key/'], ['Will it fit?', '/compatibility-guide/'], ['Price list', '/letterbox-lock-price/'],
];
const NAV_ZH = [
  ['锁款与价格', '/zh/products/'], ['信箱锁更换', '/zh/letterbox-lock-replacement/'], ['钥匙丢失', '/zh/lost-letterbox-key/'],
  ['价目表', '/zh/letterbox-lock-price/'], ['索取报价', '/zh/quote/'],
];
/** Same page in the other language (set by pages.mjs from LANG_PAIRS), else that language's homepage. */
const otherLang = (page) => page.altPath || (page.lang === 'zh' ? '/' : '/zh/');

export function businessNode() {
  const r = priceRange();
  return {
    '@type': 'Locksmith', '@id': `${SITE.url}/#business`, name: SITE.name, legalName: SITE.legalName, alternateName: SITE.formerName,
    identifier: { '@type': 'PropertyValue', propertyID: 'UEN', value: SITE.uen }, url: SITE.url + '/', telephone: SITE.phone,
    image: abs('/' + 'assets/img/' + OG_IMAGE.file), logo: abs('/assets/img/brand/icon-512.png'),
    priceRange: `S$${r.low}–S$${r.high}`, currenciesAccepted: 'SGD', paymentAccepted: 'PayNow, bank transfer, cash',
    address: { '@type': 'PostalAddress', addressCountry: 'SG', addressLocality: 'Singapore' },
    areaServed: { '@type': 'Country', name: 'Singapore' },
    openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: CLAIMS.hours.schemaHours.opens, closes: CLAIMS.hours.schemaHours.closes }],
    sameAs: [CLAIMS.ratings.carousell.url],
  };
}

function schema(page) {
  /** @type {Record<string, any>[]} */
  const g = [businessNode(), { '@type': 'WebSite', '@id': `${SITE.url}/#website`, url: SITE.url + '/', name: SITE.name, inLanguage: ['en-SG', 'zh-SG'], publisher: { '@id': `${SITE.url}/#business` } },
    { '@type': 'WebPage', '@id': abs(page.path) + '#webpage', url: abs(page.path), name: page.title, description: page.description, inLanguage: page.lang === 'zh' ? 'zh-SG' : 'en-SG', dateModified: SITE.updated, isPartOf: { '@id': `${SITE.url}/#website` } }];
  if (page.crumbs?.length > 1) g.push({ '@type': 'BreadcrumbList', itemListElement: page.crumbs.map(([n, p], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: abs(p) })) });
  for (const id of page.schemaProducts || []) {
    const p = PRODUCTS.find((x) => x.id === id);
    const zh = page.lang === 'zh';
    g.push({ '@type': 'Product', name: zh ? `${p.zh}（含安装）` : `${p.name} (supplied and installed)`, sku: p.id, description: zh ? p.zhShort : p.short, category: zh ? '信箱锁' : 'Letterbox lock',
      offers: { '@type': 'Offer', price: String(p.price), priceCurrency: 'SGD', url: abs(page.path) + '#' + p.id, seller: { '@id': `${SITE.url}/#business` } } });
  }
  if (page.service) g.push({ '@type': 'Service', name: page.service, serviceType: page.service, provider: { '@id': `${SITE.url}/#business` }, areaServed: { '@type': 'Country', name: 'Singapore' } });
  if (page.faqs?.length) g.push({ '@type': 'FAQPage', mainEntity: page.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': g }).replace(/</g, '\u003c');
}

/** Data for the quote estimate (JSON, not executable, so it is allowed by the Content-Security-Policy). */
const quoteConfig = () => JSON.stringify({ whatsapp: SITE.whatsapp, prices: Object.fromEntries(PRODUCTS.map((p) => [p.id, p.price])), extras: EXTRAS, bulk: BULK.tiers, quoteFrom: BULK.quoteFrom }).replace(/</g, '\u003c');

/** Content-Security-Policy, used in the page <meta> tag and in the _headers file. GA4 hosts are added only when GA4_ID is set. */
export function cspValue() {
  const ga = ENV.ga4;
  return "default-src 'self'; script-src 'self'" + (ga ? ' https://www.googletagmanager.com' : '') + "; style-src 'self'; img-src 'self' data:" + (ga ? ' https://*.google-analytics.com https://*.googletagmanager.com' : '') + "; connect-src 'self'" + (ga ? ' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com' : '') + "; base-uri 'self'; form-action 'self' https://wa.me; object-src 'none'; upgrade-insecure-requests";
}

function head(page) {
  const url = abs(page.path), zh = page.lang === 'zh';
  const csp = cspValue();
  return `<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="${csp}">
<meta name="referrer" content="strict-origin-when-cross-origin">
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.description)}">
${page.noindex ? '<meta name="robots" content="noindex, follow">' : ''}
<link rel="canonical" href="${url}">
${(page.alternates || []).map(([l, p]) => `<link rel="alternate" hreflang="${l}" href="${abs(p)}">`).join('\n')}
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(SITE.name)}">
<meta property="og:locale" content="${zh ? 'zh_SG' : 'en_SG'}">
${page.altPath ? `<meta property="og:locale:alternate" content="${zh ? 'en_SG' : 'zh_SG'}">` : ''}
<meta property="og:title" content="${esc(page.title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${abs('/assets/img/' + OG_IMAGE.file)}">
<meta property="og:image:width" content="${OG_IMAGE.width}"><meta property="og:image:height" content="${OG_IMAGE.height}">
<meta property="og:image:alt" content="${esc(SITE.name)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0f3d3e">
${ENV.gsc ? `<meta name="google-site-verification" content="${esc(ENV.gsc)}">` : ''}
${ENV.bing ? `<meta name="msvalidate.01" content="${esc(ENV.bing)}">` : ''}
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="stylesheet" href="/assets/css/site.css?v=${ASSET.css}">
<script src="/assets/js/site.js?v=${ASSET.js}" defer></script>
${page.noindex ? '' : `<script type="application/ld+json">${schema(page)}</script>`}
${page.quote ? `<script type="application/json" data-quote-config>${quoteConfig()}</script>` : ''}
</head>`;
}

function header(page) {
  const zh = page.lang === 'zh';
  /** @type {string[][]} */
  const links = zh ? NAV_ZH : NAV;
  const alt = otherLang(page);
  return `<a class="skip" href="#main">${zh ? '跳到主要内容' : 'Skip to main content'}</a>
<header class="site-header">
  <div class="wrap bar">
    <a class="brand" href="${zh ? '/zh/' : '/'}" aria-label="${esc(SITE.name)}${zh ? '，首页' : ', home'}">${LOGO}<span class="brand-text"><strong>${esc(SITE.name)}</strong><small>${esc(zh ? SITE.taglineZh : SITE.tagline)}</small></span></a>
    <nav class="nav" id="site-nav" aria-label="${zh ? '主导航' : 'Main'}">
      <ul>${links.map(([t, h]) => `<li><a href="${h}"${h === page.path ? ' aria-current="page"' : ''}>${esc(t)}</a></li>`).join('')}
      <li class="nav-zh"><a href="${alt}" lang="${zh ? 'en' : 'zh'}" hreflang="${zh ? 'en-SG' : 'zh-SG'}">${zh ? 'English' : '中文'}</a></li></ul>
    </nav>
    <div class="bar-actions">
      <a class="btn btn-call btn-sm hide-sm" href="tel:${SITE.phone}" data-ev="call_click">${icon.call}<span>${SITE.phoneDisplay}</span></a>
      ${btnWa('WhatsApp', zh ? WA_DEFAULT_ZH : WA_DEFAULT, ' btn-sm hide-sm')}
      <button class="menu-btn" type="button" aria-expanded="false" aria-controls="site-nav"><span class="menu-icon" aria-hidden="true"></span><span>${zh ? '菜单' : 'Menu'}</span></button>
    </div>
  </div>
</header>`;
}

function crumbs(page) {
  if (!page.crumbs || page.crumbs.length < 2) return '';
  return `<nav class="crumbs wrap" aria-label="Breadcrumb"><ol>${page.crumbs.map(([n, p], i) => i === page.crumbs.length - 1 ? `<li aria-current="page">${esc(n)}</li>` : `<li><a href="${p}">${esc(n)}</a></li>`).join('')}</ol></nav>`;
}

function footer(page) {
  const zh = page.lang === 'zh';
  /** @type {[string, string[][]][]} */
  const cols = zh ? [
    ['锁款', [['全部锁款与价格', '/zh/products/'], ['价目表', '/zh/letterbox-lock-price/'], ['索取报价', '/zh/quote/']]],
    ['服务', [['信箱锁更换', '/zh/letterbox-lock-replacement/'], ['信箱钥匙丢失', '/zh/lost-letterbox-key/'], ['密码锁（英文）', '/no-battery-letterbox-lock/'], ['电子锁（英文）', '/digital-letterbox-lock/'], ['团购与批量（英文）', '/group-letterbox-lock-replacement/']]],
    ['帮助（英文页面）', [['装得上吗？', '/compatibility-guide/'], ['问题与指南', '/guides/'], ['关于我们', '/about/'], ['保修', '/warranty/'], ['服务条款', '/terms/'], ['隐私政策', '/privacy-policy/'], ['English', otherLang(page)]]],
  ] : [
    ['Locks', [['All locks & prices', '/products/'], ['Combination / keyless', '/no-battery-letterbox-lock/'], ['Digital letterbox locks', '/digital-letterbox-lock/'], ['Price list', '/letterbox-lock-price/']]],
    ['Services', [['Letterbox lock replacement', '/letterbox-lock-replacement/'], ['Installation', '/letterbox-lock-installation/'], ['Repair or replace', '/repair-or-replace/'], ['Lost letterbox key', '/lost-letterbox-key/'], ['Urgent / after-hours', '/24-hour-letterbox-locksmith/'], ['HDB', '/hdb-letterbox-lock/'], ['BTO', '/bto-letterbox-lock/'], ['Condo', '/condo-mailbox-lock/'], ['Landed & outdoor', '/mailbox-lock-replacement/'], ['Bulk & group', '/group-letterbox-lock-replacement/']]],
    ['Help', [['Will it fit? Compatibility guide', '/compatibility-guide/'], ['Problems & guides', '/guides/'], ['Request a quote', '/quote/'], ['About us', '/about/'], ['Warranty', '/warranty/'], ['Terms', '/terms/'], ['Cancellation', '/cancellation/'], ['Privacy policy', '/privacy-policy/'], ['中文', otherLang(page)]]],
  ];
  /** @param {string} t */
  const langAttr = (t) => (t === '中文' ? ' lang="zh" hreflang="zh-SG"' : t === 'English' ? ' lang="en" hreflang="en-SG"' : '');
  return `<footer class="site-footer">
  <div class="wrap footer-grid">
    <div><p class="brand-foot">${LOGO}<span><strong>${esc(SITE.name)}</strong><small>${esc(zh ? SITE.taglineZh : SITE.tagline)}</small></span></p>
      <p class="uen">${zh ? '新加坡注册商家' : 'Registered business in Singapore'} · <span lang="en">UEN ${esc(SITE.uen)}</span></p>
      <p>${esc(claim(CLAIMS.specialist, page.lang))}${zh ? '' : '.'}</p>
      <p><a href="tel:${SITE.phone}">${SITE.phoneDisplay}</a> · <a href="${esc(waLink(zh ? WA_DEFAULT_ZH : WA_DEFAULT))}" target="_blank" rel="noopener">WhatsApp</a><br>${esc(claim(CLAIMS.hours, page.lang))}<br>${zh ? '付款方式：' : 'Payment: '}${esc(claim(CLAIMS.payment, page.lang))}</p></div>
    ${cols.map(([h, links]) => `<nav aria-label="${esc(h)}"><h2 class="h-foot">${esc(h)}</h2><ul>${links.map(([t, href]) => `<li><a href="${href}"${langAttr(t)}>${esc(t)}</a></li>`).join('')}</ul></nav>`).join('')}
  </div>
  <p class="wrap legal">© ${SITE.updated.slice(0, 4)} ${esc(SITE.legalName)} (UEN ${esc(SITE.uen)}). ${zh ? '网站价格以施工前确认为准。' : 'Prices on this website are confirmed with you before any work starts.'} <span class="note-sm">${zh ? '更新于' : 'Last updated'} <time datetime="${SITE.updated}">${SITE.updated}</time></span></p>
</footer>
<nav class="contact-bar" aria-label="${zh ? '快速联系' : 'Quick contact'}">
  <a href="tel:${SITE.phone}" data-ev="call_click">${icon.call}<span>${zh ? '致电' : 'Call'}</span></a>
  <a class="cb-wa" href="${esc(waLink(zh ? WA_DEFAULT_ZH : WA_DEFAULT))}" target="_blank" rel="noopener" data-ev="whatsapp_click">${icon.wa}<span>WhatsApp</span></a>
  <a href="${quotePath(page.lang)}" data-ev="quote_click">${icon.quote}<span>${zh ? '报价' : 'Quote'}</span></a>
</nav>`;
}

export function render(page, body) {
  return `<!doctype html>
<html lang="${page.lang === 'zh' ? 'zh-SG' : 'en-SG'}"${ENV.ga4 ? ` data-ga="${esc(ENV.ga4)}"` : ''}>
${head(page)}
<body>
${header(page)}
<main id="main" tabindex="-1">
${crumbs(page)}
${body}
</main>
${footer(page)}
</body>
</html>
`;
}
