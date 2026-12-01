import { html, raw, jsonScript } from './html.mjs';
import { header, footer, lightbox } from './components.mjs';

export function documentHtml(c, { title, description, body, schema, ogType = 'website', image, noindex = false, hreflang = null }) {
  const b = c.site.business;
  const url = b.url + c.path;
  const img = image || `${b.url}assets/img/og-cover.jpg`;
  return '<!doctype html>\n' + html`<html lang="${c.t.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${title}</title>
<meta name="description" content="${description}">
<meta name="robots" content="${noindex ? 'noindex,follow' : 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1'}">
<meta name="theme-color" content="#0b1220">
<meta name="format-detection" content="telephone=no">
${noindex ? '' : html`<link rel="canonical" href="${url}">`}
${hreflang ? hreflang.map(([l, h]) => html`<link rel="alternate" hreflang="${l}" href="${h}">`) : ''}
<meta property="og:type" content="${ogType}">
<meta property="og:locale" content="${c.zh ? 'zh_SG' : 'en_SG'}">
<meta property="og:site_name" content="${b.name}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${img}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${b.name} — letterbox lock installed on an HDB mailbox">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${c.A('favicon.svg')}" type="image/svg+xml">
<link rel="icon" href="${c.A('favicon-32.png')}" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="${c.A('apple-touch-icon.png')}">
<link rel="manifest" href="${c.A('site.webmanifest')}">
<link rel="stylesheet" href="${c.A('assets/css/site.css')}?v=${c.version}">
${schema ? html`<script type="application/ld+json">${jsonScript(schema)}</script>` : ''}
</head>
<body class="${c.isHome ? 'is-home' : 'is-inner'}">
${header(c)}
<main id="main">
${body}
</main>
${lightbox()}
${footer(c)}
<script src="${c.A('assets/js/data.js')}?v=${c.version}" defer></script>
<script src="${c.A('assets/js/pricing.js')}?v=${c.version}" defer></script>
<script src="${c.A('assets/js/app.js')}?v=${c.version}" defer></script>
</body>
</html>
`.toString();
}

/** Schema helpers */
export const breadcrumbSchema = (c, items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [['', c.t.home], ...items].map(([p, n], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: c.site.business.url + p })),
});
export const faqSchema = items => ({
  '@type': 'FAQPage',
  mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
});
export const webPageSchema = (c, name, description) => ({
  '@type': 'WebPage', '@id': c.site.business.url + c.path + '#webpage', url: c.site.business.url + c.path,
  name, description, inLanguage: c.t.lang, dateModified: c.today,
  isPartOf: { '@id': c.site.business.url + '#website' }, about: { '@id': c.site.business.url + '#business' },
});
