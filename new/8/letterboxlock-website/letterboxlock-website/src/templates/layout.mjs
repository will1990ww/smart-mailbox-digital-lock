import { SITE, PRODUCTS, priceRange, PRICING } from '../data/site.mjs';
import { T } from '../content/strings.mjs';

export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const waHref = (text) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
export const abs = p => SITE.url + p;
export const ASSET = { css: '', js: '' }; // filled by build with content hashes

export const ICONS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true">
<symbol id="i-wa" viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.25-.12-1.47-.72-1.7-.8s-.39-.12-.56.12-.64.8-.78.97-.29.18-.54.06a6.7 6.7 0 0 1-3.3-2.9c-.25-.43.25-.4.71-1.33a.45.45 0 0 0 0-.42c-.06-.12-.56-1.34-.76-1.84s-.4-.42-.56-.43h-.48a.92.92 0 0 0-.66.31 2.8 2.8 0 0 0-.87 2.07 4.85 4.85 0 0 0 1 2.58 11.1 11.1 0 0 0 4.25 3.76c1.58.68 2.2.74 3 .62a2.53 2.53 0 0 0 1.66-1.17 2.05 2.05 0 0 0 .14-1.17c-.06-.1-.23-.16-.48-.28z"/></symbol>
<symbol id="i-phone" viewBox="0 0 24 24"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></symbol>
<symbol id="i-lock" viewBox="0 0 24 24"><path d="M18 8h-1V6a5 5 0 0 0-10 0v2H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2zm-6 9a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm3.1-9H8.9V6a3.1 3.1 0 0 1 6.2 0z"/></symbol>
<symbol id="i-google" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.5 12.3c0-.8-.1-1.5-.2-2.2H12v4.2h5.9a5 5 0 0 1-2.2 3.3v2.7h3.6c2-1.9 3.2-4.7 3.2-8z"/><path fill="#34A853" d="M12 23c3 0 5.5-1 7.3-2.7l-3.6-2.7c-1 .7-2.2 1-3.7 1-2.9 0-5.3-1.9-6.2-4.5H2.1v2.8A11 11 0 0 0 12 23z"/><path fill="#FBBC05" d="M5.8 14.1a6.6 6.6 0 0 1 0-4.2V7.1H2.1a11 11 0 0 0 0 9.8z"/><path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.2 1.7l3.2-3.2A11 11 0 0 0 2.1 7.1l3.7 2.8C6.7 7.3 9.1 5.4 12 5.4z"/></symbol>
<symbol id="i-carousell" viewBox="0 0 24 24"><rect width="24" height="24" rx="6" fill="#D2232A"/><path d="M15.8 15.6a5 5 0 1 1 0-7.2l-1.6 1.5a2.8 2.8 0 1 0 0 4.2z" fill="#fff"/></symbol>
<symbol id="i-down" viewBox="0 0 24 24"><path d="M12 16.6 4.7 9.3l1.4-1.4 5.9 5.9 5.9-5.9 1.4 1.4z"/></symbol>
</svg>`;

const LOGO = `<svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="7" fill="currentColor"/><rect x="7" y="9" width="18" height="15" rx="2" fill="none" stroke="var(--logo-in,#fff)" stroke-width="2"/><rect x="10" y="12" width="9" height="2" rx="1" fill="var(--logo-in,#fff)"/><circle cx="20" cy="19" r="2.2" fill="#22c55e"/></svg>`;

/* ----------------------------------------------------------------- schema */
export const businessNode = (lang) => ({
  '@type': 'Locksmith',
  '@id': `${SITE.url}/#business`,
  name: SITE.brand,
  alternateName: [SITE.gbpName, SITE.brandZh, 'Letterbox Lock SG', 'Mailbox Lock Singapore'],
  url: SITE.url + '/',
  telephone: SITE.phone,
  image: abs('/assets/img/brand/og-cover.jpg'),
  logo: abs('/assets/img/brand/logo-512.png'),
  priceRange: `S$${priceRange().low}–S$${priceRange().high}`,
  currenciesAccepted: 'SGD',
  paymentAccepted: SITE.payment.join(', '),
  description: 'Dedicated letterbox and mailbox lock specialist in Singapore, open 24 hours. Supply and installation of digital touch-PIN, battery-free combination and keyed letterbox locks for HDB, BTO, condo, landed and commercial mailboxes, with a 1-year warranty.',
  slogan: 'Letterbox locks are all we do.',
  address: { '@type': 'PostalAddress', addressLocality: 'Singapore', addressCountry: 'SG' },
  areaServed: { '@type': 'Country', name: 'Singapore' },
  openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '00:00', closes: '23:59' }],
  knowsLanguage: ['en', 'zh'],
  sameAs: [SITE.links.carousell, SITE.links.google],
  contactPoint: [{ '@type': 'ContactPoint', telephone: SITE.phone, contactType: 'customer service', areaServed: 'SG', availableLanguage: SITE.languages }],
  hasOfferCatalog: {
    '@type': 'OfferCatalog', name: 'Letterbox locks: supply and installation',
    itemListElement: PRODUCTS.map(p => ({ '@type': 'Offer', priceCurrency: 'SGD', price: String(p.price), availability: 'https://schema.org/InStock', url: abs(`/products/${p.slug}/`), itemOffered: { '@id': abs(`/products/${p.slug}/#product`) } })),
  },
});

export const productNode = (p, lang = 'en') => ({
  '@type': 'Product', '@id': abs(`/products/${p.slug}/#product`),
  name: `${p.en.name} (supply + installation)`, sku: p.id, category: 'Letterbox lock',
  description: p.en.short, image: abs(`/assets/img/gallery/${p.img}`),
  color: p.colours.join(', '), ...(p.brand ? { brand: { '@type': 'Brand', name: p.brand } } : {}),
  offers: { '@type': 'Offer', priceCurrency: 'SGD', price: String(p.price), availability: 'https://schema.org/InStock', url: abs(`/products/${p.slug}/`),
    seller: { '@id': `${SITE.url}/#business` },
    warranty: { '@type': 'WarrantyPromise', durationOfWarranty: { '@type': 'QuantitativeValue', value: PRICING.warrantyMonths, unitCode: 'MON' } } },
});

const crumbNode = (crumbs) => ({ '@type': 'BreadcrumbList', itemListElement: crumbs.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(path) })) });
const faqNode = (faqs, lang) => ({ '@type': 'FAQPage', inLanguage: T[lang].htmlLang, mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });

export function schema(page) {
  const lang = page.lang, url = abs(page.path);
  const g = [businessNode(lang),
    { '@type': 'WebSite', '@id': `${SITE.url}/#website`, url: SITE.url + '/', name: SITE.brand, inLanguage: ['en-SG', 'zh-SG'], publisher: { '@id': `${SITE.url}/#business` } },
    { '@type': 'WebPage', '@id': url + '#webpage', url, name: page.title, description: page.desc, inLanguage: T[lang].htmlLang, dateModified: SITE.updated, isPartOf: { '@id': `${SITE.url}/#website` }, about: { '@id': `${SITE.url}/#business` }, ...(page.image ? { primaryImageOfPage: abs(page.image) } : {}) }];
  if (page.crumbs && page.crumbs.length > 1) g.push(crumbNode(page.crumbs));
  if (page.service) g.push({ '@type': 'Service', '@id': url + '#service', name: page.service, serviceType: page.service, provider: { '@id': `${SITE.url}/#business` }, areaServed: page.areaServed ? { '@type': 'City', name: page.areaServed } : { '@type': 'Country', name: 'Singapore' }, offers: { '@type': 'AggregateOffer', priceCurrency: 'SGD', lowPrice: String(priceRange().low), highPrice: String(priceRange().high), offerCount: String(PRODUCTS.length) } });
  (page.products || []).forEach(p => g.push(productNode(p, lang)));
  if (page.itemList) g.push({ '@type': 'ItemList', itemListElement: PRODUCTS.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: abs(`/products/${p.slug}/`), name: p.en.name })) });
  if (page.faqs && page.faqs.length) g.push(faqNode(page.faqs, lang));
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': g }).replace(/</g, '\\u003c');
}

/* -------------------------------------------------------------------- head */
function head(page) {
  const t = T[page.lang], url = abs(page.path);
  const alt = page.alt ? [[page.lang === 'en' ? 'en-SG' : 'zh-SG', page.path], [page.lang === 'en' ? 'zh-SG' : 'en-SG', page.alt], ['x-default', page.lang === 'en' ? page.path : page.alt]] : [];
  const pre = page.preload ? `<link rel="preload" as="image" href="${page.preload}-1536.webp" imagesrcset="${page.preload}-768.webp 768w, ${page.preload}-1536.webp 1536w" imagesizes="100vw" fetchpriority="high">` : '';
  return `<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.desc)}">
<meta name="robots" content="${page.noindex ? 'noindex,follow' : 'index,follow,max-image-preview:large,max-snippet:-1'}">
<meta name="theme-color" content="#171a20">
<meta name="format-detection" content="telephone=no">
<link rel="canonical" href="${url}">
${alt.map(([h, p]) => `<link rel="alternate" hreflang="${h}" href="${abs(p)}">`).join('')}
<meta property="og:type" content="${page.ogType || 'website'}">
<meta property="og:site_name" content="${esc(SITE.brand)}">
<meta property="og:locale" content="${t.ogLocale}">
<meta property="og:title" content="${esc(page.title)}">
<meta property="og:description" content="${esc(page.desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${abs('/assets/img/brand/og-cover.jpg')}">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
${pre}
<link rel="stylesheet" href="/assets/css/site.css?v=${ASSET.css}">
<script type="application/ld+json">${schema(page)}</script>
</head>`;
}

/* ------------------------------------------------------------------ header */
function header(page) {
  const t = T[page.lang];
  const langHref = page.alt || (page.lang === 'en' ? '/zh/' : '/');
  return `<header class="hdr${page.heroTheme === 'dark' ? ' on-dark' : ''}${page.heroTheme ? '' : ' solid'}" data-hdr>
  <div class="wrap">
    <a class="logo" href="${t.prefix || ''}/" aria-label="${esc(SITE.brand)}, ${t.home}">${LOGO}<span>LETTERBOX LOCK<small>SINGAPORE</small></span></a>
    <nav class="nav" aria-label="Primary">${t.nav.map(([l, h, c]) => `<a href="${h}"${c ? ` class="${c}"` : ''}${h === page.path ? ' aria-current="page"' : ''}>${esc(l)}</a>`).join('')}</nav>
    <div class="hdr-actions">
      <a class="hide-sm" href="${langHref}" hreflang="${page.lang === 'en' ? 'zh-SG' : 'en-SG'}" lang="${page.lang === 'en' ? 'zh' : 'en'}" data-ev="lang_switch" aria-label="${t.langLabel}">${t.lang}</a>
      <a class="hide-sm" href="tel:${SITE.phone}" data-ev="call_header">${SITE.phoneShort}</a>
      <button type="button" data-menu aria-expanded="false" aria-controls="drawer">${t.menu}</button>
    </div>
  </div>
</header>
<div class="drawer" id="drawer" aria-hidden="true">
  <div class="drawer-bg" data-menu-close></div>
  <div class="drawer-panel" role="dialog" aria-modal="true" aria-label="${t.menu}">
    <button type="button" class="drawer-close" data-menu-close aria-label="${t.close}">×</button>
    <nav aria-label="${t.menu}">${t.drawer.map(([a, b]) => a === 'grp' ? `<div class="grp">${esc(b)}</div>` : `<a href="${b}">${esc(a)}</a>`).join('')}
      <div class="sep"></div>
      <a href="tel:${SITE.phone}" data-ev="call_drawer">${t.call} ${SITE.phoneDisplay}</a>
      <a href="${waHref(t.wa.quote)}" target="_blank" rel="noopener" data-wa="quote" data-ev="wa_drawer">${t.whatsapp}</a>
      <a href="${langHref}" lang="${page.lang === 'en' ? 'zh' : 'en'}">${t.lang}</a>
    </nav>
  </div>
</div>`;
}

/* ------------------------------------------------------------------ footer */
function footer(page) {
  const t = T[page.lang];
  return `<footer class="ftr">
  <div class="wrap ftr-grid">
    <div class="about">
      <a class="logo" href="${t.prefix || ''}/" style="color:var(--ink);margin-bottom:14px">${LOGO}<span>LETTERBOX LOCK<small>SINGAPORE</small></span></a>
      <p>${esc(t.footerAbout)}</p>
      <p>${t.open24} · <a href="tel:${SITE.phone}">${SITE.phoneDisplay}</a><br>${t.payment}: ${SITE.payment.join(' · ')}</p>
      <p><a href="${SITE.links.google}" target="_blank" rel="noopener">Google ${SITE.ratings.google.value.toFixed(1)}★</a> · <a href="${SITE.links.carousell}" target="_blank" rel="noopener">Carousell ${SITE.ratings.carousell.value}★</a></p>
    </div>
    ${t.footerCols.map(([h, links]) => `<nav aria-label="${esc(h)}"><strong>${esc(h)}</strong>${links.map(([l, href]) => `<a href="${href}">${esc(l)}</a>`).join('')}</nav>`).join('')}
  </div>
  <p class="copy">${esc(t.copyright(SITE.updated.slice(0, 4), page.lang === 'zh' ? SITE.brandZh + ' ' + SITE.brand : SITE.brand))}</p>
</footer>`;
}

const mbar = (page) => {
  const t = T[page.lang];
  return `<nav class="mbar" aria-label="Quick contact">
  <a href="tel:${SITE.phone}" data-ev="call_sticky"><svg class="i"><use href="#i-phone"/></svg>${t.call}</a>
  <a class="wa" href="${waHref(t.wa.quote)}" target="_blank" rel="noopener" data-wa="quote" data-ev="wa_sticky"><svg class="i"><use href="#i-wa"/></svg>${t.waPhoto}</a>
  <a href="${t.prefix}/order/" data-ev="order_sticky"><svg class="i"><use href="#i-lock"/></svg>${t.order}<span class="count" data-cart-count hidden>0</span></a>
</nav>`;
};

export function render(page, body) {
  const t = T[page.lang];
  return `<!doctype html>
<html lang="${t.htmlLang}"${page.htmlClass ? ` class="${page.htmlClass}"` : ''}>
${head(page)}
<body>
${ICONS}
<a class="skip" href="#main">${t.skip}</a>
${header(page)}
<main id="main">
${body}
</main>
${page.noFooter ? '' : footer(page)}
${page.noMbar ? '' : mbar(page)}
<dialog class="lb" id="lightbox"><button type="button" class="lb-close" aria-label="${t.close}">×</button><img alt="" width="900" height="900"><p></p></dialog>
<div class="toast" id="toast" role="status" aria-live="polite" hidden></div>
<script src="/assets/js/site.js?v=${ASSET.js}" defer></script>
</body>
</html>
`;
}
