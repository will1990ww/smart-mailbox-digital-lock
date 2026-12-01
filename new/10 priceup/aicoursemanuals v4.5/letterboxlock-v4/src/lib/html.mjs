/** Reusable HTML components. Pure functions returning strings. All dynamic text is escaped. */
import { SITE, CLAIMS, EXTRAS, BULK, REVIEWS, JOB_PHOTOS } from '../data/business.mjs';
import { PRODUCTS, CATEGORIES, priceRange, LABELS_ZH } from '../data/catalog.mjs';
import { existsSync } from 'node:fs';
import { IMAGES, imageDir } from '../data/assets.mjs';

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const waLink = (text) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
export const WA_DEFAULT = "Hi, I'd like a quote for a letterbox lock. I'll send a photo of the mailbox front.";
export const WA_DEFAULT_ZH = '您好，我想咨询信箱锁报价，我会发送信箱正面照片。';
/** Quote page for a language. */
export const quotePath = (lang = 'en') => (lang === 'zh' ? '/zh/quote/' : '/quote/');
/** Claim wording in the page language (Chinese falls back to English if a translation is missing). */
export const claim = (c, lang = 'en') => (lang === 'zh' && c.zh ? c.zh : c.text);

const ICON = {
  wa: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.25-.12-1.47-.72-1.7-.8s-.39-.12-.56.12-.64.8-.78.97-.29.18-.54.06a6.7 6.7 0 0 1-3.3-2.9c-.25-.43.25-.4.71-1.33a.45.45 0 0 0 0-.42c-.06-.12-.56-1.34-.76-1.84s-.4-.42-.56-.43h-.48a.92.92 0 0 0-.66.31 2.8 2.8 0 0 0-.87 2.07 4.85 4.85 0 0 0 1 2.58 11.1 11.1 0 0 0 4.25 3.76c1.58.68 2.2.74 3 .62a2.53 2.53 0 0 0 1.66-1.17 2.05 2.05 0 0 0 .14-1.17c-.06-.1-.23-.16-.48-.28z"/></svg>',
  call: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg>',
  quote: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zm-1 7V3.5L18.5 9zM8 13h8v2H8zm0 4h8v2H8z"/></svg>',
};

/* ------------------------------------------------------------- buttons */
export const btnWa = (label = 'WhatsApp us', text = WA_DEFAULT, extra = '', ev = 'whatsapp_click') =>
  `<a class="btn btn-wa${extra}" href="${esc(waLink(text))}" target="_blank" rel="noopener" data-ev="${ev}">${ICON.wa}<span>${esc(label)}</span></a>`;
export const btnCall = (label = 'Call now', extra = '') =>
  `<a class="btn btn-call${extra}" href="tel:${SITE.phone}" data-ev="call_click">${ICON.call}<span>${esc(label)}</span></a>`;
export const btnQuote = (label = 'Request a quote', href = '/quote/', extra = '') =>
  `<a class="btn btn-quote${extra}" href="${esc(href)}" data-ev="quote_click">${ICON.quote}<span>${esc(label)}</span></a>`;
/** @param {{ wa?: string, waText?: string, quoteHref?: string, lang?: 'en'|'zh' }} [opts] */
export const ctaGroup = (opts = {}) => {
  const zh = opts.lang === 'zh';
  return `<div class="cta-group">${btnWa(opts.wa || (zh ? 'WhatsApp 咨询' : 'WhatsApp us'), opts.waText || (zh ? WA_DEFAULT_ZH : WA_DEFAULT))}${btnCall(zh ? '致电' : 'Call now')}${btnQuote(zh ? '索取报价' : 'Get a quote', opts.quoteHref || quotePath(opts.lang))}</div>`;
};
export const icon = ICON;

/* -------------------------------------------------------------- images */
/** True when an image is listed in assets.mjs AND all its files exist (checked at build time). @param {string} name */
export function hasImage(name) {
  const im = IMAGES[name];
  return !!im && im.widths.every((w) => existsSync(new URL(`../assets/img/${imageDir(name)}/${name}-${w}.webp`, import.meta.url)));
}

/** @param {string} name @param {{ sizes?: string, eager?: boolean, cls?: string, lang?: 'en'|'zh' }} [opts] */
export function picture(name, { sizes = '(min-width: 960px) 30vw, (min-width: 600px) 45vw, 100vw', eager = false, cls = '', lang = 'en' } = {}) {
  const im = IMAGES[name];
  if (!im) throw new Error(`Unknown image ${name}`);
  const dir = imageDir(name);
  const srcset = im.widths.map((w) => `/assets/img/${dir}/${name}-${w}.webp ${w}w`).join(', ');
  const w = im.widths[0], h = Math.round(w * 3 / 4);
  return `<figure class="pic${cls ? ' ' + cls : ''}"><img src="/assets/img/${dir}/${name}-${w}.webp" srcset="${srcset}" sizes="${sizes}" alt="${esc(lang === 'zh' && im.altZh ? im.altZh : im.alt)}" width="${w}" height="${h}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">${im.sample ? `<figcaption class="sample-tag">${lang === 'zh' ? '实物照片' : 'Actual Product'}</figcaption>` : ''}</figure>`;
}

/* ------------------------------------------------------------- product */
/** @param {any} p @param {{ headingLevel?: number, eager?: boolean, lang?: 'en'|'zh' }} [opts] */
export function productCard(p, { headingLevel = 3, eager = false, lang = 'en' } = {}) {
  const c = CATEGORIES[p.cat], H = `h${headingLevel}`, zh = lang === 'zh';
  const waText = zh
    ? `您好，我想了解 ${p.id} ${p.zh}（含安装 S$${p.price}），请帮我确认是否适合我的信箱，我会发送照片。`
    : `Hi, I'm interested in the ${p.id} ${p.name} (S$${p.price} installed). Can you check it fits my letterbox? I'll send a photo.`;
  const L = zh
    ? { popular: '热门', incl: '含安装', opens: '开启方式', battery: '电池', coin: '纽扣电池', none: '无需电池', colours: '颜色', best: '适合', fit: '上门前根据您的照片确认尺寸', wa: 'WhatsApp', quote: '索取报价' }
    : { popular: 'Popular', incl: 'including installation', opens: 'Opens with', battery: 'Battery', coin: 'Coin battery', none: 'None needed', colours: 'Colours', best: 'Best for', fit: 'Fit checked from your photo before we come', wa: 'WhatsApp', quote: 'Get a quote' };
  const note = zh ? p.zhNote : p.note;
  return `<article class="card product" id="${p.id}" data-cat="${p.cat}" data-battery="${p.battery ? 'yes' : 'no'}">
  ${picture(p.photo && hasImage(p.photo) ? p.photo : c.image, { eager, lang, sizes: '(min-width: 1100px) 340px, (min-width: 640px) 45vw, 92vw' })}
  <div class="card-body">
    <p class="card-kicker">${esc(p.id)} · ${esc(zh ? c.zh : c.en)}${p.popular ? ` · <span class="tag">${L.popular}</span>` : ''}</p>
    <${H} class="card-title">${esc(zh ? p.zh : p.name)}</${H}>
    <p class="price"><strong>S$${p.price}</strong> <span>${L.incl}</span></p>
    <p>${esc(zh ? p.zhShort : p.short)}</p>
    <dl class="specs">
      <div><dt>${L.opens}</dt><dd>${esc(zh ? p.zhOpens : p.opens)}</dd></div>
      <div><dt>${L.battery}</dt><dd>${p.battery ? L.coin : L.none}</dd></div>
      <div><dt>${L.colours}</dt><dd>${esc(p.colours.map((x) => (zh ? LABELS_ZH[x] || x : x)).join(zh ? '、' : ', '))}</dd></div>
      <div><dt>${L.best}</dt><dd>${esc(zh ? p.zhBest : p.best)}</dd></div>
    </dl>
    ${note ? `<p class="note-sm">${esc(note)}</p>` : ''}
    <p class="fit"><span aria-hidden="true">✓</span> ${L.fit}</p>
  </div>
  <div class="card-actions">${btnWa(L.wa, waText, ' btn-sm', 'whatsapp_product')}${btnQuote(L.quote, `${quotePath(lang)}?lock=${p.id}`, ' btn-sm btn-ghost')}</div>
</article>`;
}

/** @param {{ ids?: string[], filters?: boolean, headingLevel?: number, eagerFirst?: boolean, lang?: 'en'|'zh' }} [opts] */
export function productGrid({ ids, filters = false, headingLevel = 3, eagerFirst = false, lang = 'en' } = {}) {
  const list = ids ? ids.map((id) => PRODUCTS.find((p) => p.id === id)) : PRODUCTS;
  const zh = lang === 'zh';
  const F = zh ? ['筛选锁款', `全部 ${list.length} 款`, '免电池', '密码锁', '电子锁', '钥匙锁'] : ['Filter locks', `All ${list.length}`, 'No battery', 'Combination', 'Digital', 'Key'];
  const chips = filters ? `<div class="filters" role="group" aria-label="${F[0]}">
    <button type="button" aria-pressed="true" data-filter="all">${F[1]}</button>
    <button type="button" aria-pressed="false" data-filter="nobattery">${F[2]}</button>
    <button type="button" aria-pressed="false" data-filter="combination">${F[3]}</button>
    <button type="button" aria-pressed="false" data-filter="digital">${F[4]}</button>
    <button type="button" aria-pressed="false" data-filter="key">${F[5]}</button>
  </div><p class="sr-only" role="status" data-filter-status></p>` : '';
  return `${chips}<div class="grid products-grid" data-products>${list.map((p, i) => productCard(p, { headingLevel, lang, eager: eagerFirst && i === 0 })).join('')}</div>`;
}

/* ------------------------------------------------------------ sections */
/**
 * @typedef {{ id?: string, tone?: 'soft'|'dark', eyebrow?: string, h2?: string, intro?: string, body: string, narrow?: boolean }} SectionOpts
 * @param {SectionOpts} opts
 */
export const section = ({ id, tone, eyebrow, h2, intro, body, narrow }) =>
  `<section class="section${tone ? ' tone-' + tone : ''}"${id ? ` id="${id}"` : ''}${h2 ? ` aria-labelledby="${id || slug(h2)}-h"` : ''}><div class="wrap${narrow ? ' narrow' : ''}">${h2 ? `<header class="section-head">${eyebrow ? `<p class="eyebrow">${esc(eyebrow)}</p>` : ''}<h2 id="${id || slug(h2)}-h">${esc(h2)}</h2>${intro ? `<p class="lead">${intro}</p>` : ''}</header>` : ''}${body}</div></section>`;
export const slug = (s) => {
  const ascii = String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);
  if (ascii.length >= 3) return ascii;
  let h = 0; for (const ch of String(s)) h = (h * 31 + ch.codePointAt(0)) >>> 0; // stable id for non-Latin headings
  return 's-' + h.toString(36);
};

/**
 * Trust strip for the hero: approved review ratings (linked to the source) and the registered business UEN.
 * Uses only approved facts from business.mjs; no star markup is sent to search engines.
 * @param {'en'|'zh'} [lang]
 */
export function trustStrip(lang = 'en') {
  const R = CLAIMS.ratings, zh = lang === 'zh';
  const stars = '<span class="stars" aria-hidden="true">★★★★★</span>';
  return `<ul class="trust">
  ${/** @type {[string, { value: string, count: number, url: string }][]} */ ([['Google', R.google], ['Carousell', R.carousell]]).map(([n, r]) => `<li><a href="${esc(r.url)}" target="_blank" rel="noopener">${stars}<span><strong>${r.value}</strong> ${n}<span class="t-long"> · ${zh ? `${r.count} 条评价` : `${r.count} reviews`}</span><span class="t-short"> (${r.count})</span></span></a></li>`).join('\n  ')}
  <li class="trust-uen"><span>${zh ? '注册商家' : 'Registered business'} · <strong lang="en">UEN ${esc(SITE.uen)}</strong></span></li>
</ul>`;
}

export function promiseStrip(lang = 'en') {
  const zh = lang === 'zh';
  /** @type {[{text: string, zh?: string}, string][]} */
  const items = [[CLAIMS.payLast, zh ? '最后才付款' : 'Pay after it works'], [CLAIMS.noFitNoFee, zh ? '装不上不收费' : 'No fit, no fee'], [CLAIMS.warranty, zh ? '保修 1 年' : '1-year warranty'], [CLAIMS.hours, zh ? '24 小时营业' : 'Open 24 hours']];
  return `<ul class="promise">${items.map(([c, t]) => `<li><strong>${esc(t)}</strong><span>${esc(claim(c, lang))}</span></li>`).join('')}</ul>`;
}

export function steps(items) {
  return `<ol class="steps">${items.map(([t, d]) => `<li><strong>${esc(t)}</strong><span>${esc(d)}</span></li>`).join('')}</ol>`;
}

export function faqList(faqs) {
  return `<div class="faq">${faqs.map(([q, a], i) => `<details${i === 0 ? ' open' : ''}><summary>${esc(q)}</summary><div class="faq-a"><p>${esc(a)}</p></div></details>`).join('')}</div>`;
}

/** @param {{ caption: string, head: string[], rows: string[][], rowHeader?: boolean }} opts */
export function table({ caption, head, rows, rowHeader = true }) {
  return `<div class="table-wrap" role="region" aria-label="${esc(caption)}" tabindex="0"><table><caption>${esc(caption)}</caption><thead><tr>${head.map((h) => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c, i) => i === 0 && rowHeader ? `<th scope="row">${c}</th>` : `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}

export function extrasPanel(lang = 'en') {
  const r = priceRange(), E = EXTRAS;
  if (lang === 'zh') return `<div class="grid two">
  <div class="card pad"><h3>每个含安装价格都包括</h3><ul class="ticks"><li>您选择的锁</li><li>拆除旧锁</li><li>安装、对位和测试</li><li>与您一起设定密码，或交付钥匙</li><li>${esc(CLAIMS.warranty.zh)}</li><li>不收上门费或交通费</li></ul></div>
  <div class="card pad"><h3>仅在适用时收费</h3><dl class="extras">
    <div><dt>信箱已锁住、钥匙丢失（开锁）</dt><dd>每个单位 +S$${E.lostKeyPerUnit}</dd></div>
    <div><dt>锁卡住或锈死</dt><dd>S$${E.jammedFromPerUnit} 起</dd></div>
    <div><dt>紧急上门（专程）</dt><dd>每次 +S$${E.urgentPerVisit}</dd></div>
    <div><dt>5–9 个 / 10–19 个单位</dt><dd>锁价 95 折 / 9 折</dd></div>
    <div><dt>${BULK.quoteFrom} 个以上单位、门板损坏、非标准信箱</dt><dd>书面报价</dd></div>
  </dl><p class="note-sm">含安装价格为 S$${r.low} 至 S$${r.high}。施工前我们会先与您确认价格。</p></div>
</div>`;
  return `<div class="grid two">
  <div class="card pad"><h3>Every installed price includes</h3><ul class="ticks"><li>The lock you choose</li><li>Removing the old lock</li><li>Fitting, alignment and testing</li><li>Setting your code with you, or handing over keys</li><li>${esc(CLAIMS.warranty.text)}</li><li>No call-out or transport fee</li></ul></div>
  <div class="card pad"><h3>Charged only if it applies</h3><dl class="extras">
    <div><dt>Locked mailbox, key lost (opening)</dt><dd>+S$${E.lostKeyPerUnit} per unit</dd></div>
    <div><dt>Jammed or seized lock</dt><dd>from S$${E.jammedFromPerUnit}</dd></div>
    <div><dt>Urgent visit (special trip)</dt><dd>+S$${E.urgentPerVisit} per visit</dd></div>
    <div><dt>5–9 units / 10–19 units</dt><dd>5% / 10% off lock prices</dd></div>
    <div><dt>${BULK.quoteFrom}+ units, damaged doors, non-standard boxes</dt><dd>Written quote</dd></div>
  </dl><p class="note-sm">Installed prices range from S$${r.low} to S$${r.high}. We confirm your price before any work starts.</p></div>
</div>`;
}

export function reviewsBlock(lang = 'en') {
  const R = CLAIMS.ratings, zh = lang === 'zh';
  return `<div class="ratings">
    <a class="rating" href="${esc(R.google.url)}" target="_blank" rel="noopener"><strong>${zh ? `Google 评分 ${R.google.value}` : `${R.google.value} on Google`}</strong><span>${zh ? `${R.google.count} 条评价` : `${R.google.count} reviews`}</span></a>
    <a class="rating" href="${esc(R.carousell.url)}" target="_blank" rel="noopener"><strong>${zh ? `Carousell 评分 ${R.carousell.value}` : `${R.carousell.value} on Carousell`}</strong><span>${zh ? `${R.carousell.count} 条评价` : `${R.carousell.count} reviews`}</span></a>
  </div>
  <div class="grid reviews">${REVIEWS.map((r) => `<figure class="card pad review"><blockquote lang="en"><p>${esc(r.text)}</p></blockquote><figcaption><strong>${esc(r.who)}</strong>, <span lang="en">${esc(r.job)}</span><br><span class="note-sm">${zh ? 'Carousell 评价，' : 'Carousell review, '}<span lang="en">${esc(r.when)}</span></span></figcaption></figure>`).join('')}</div>
  <p class="note-sm center">${zh ? `评分截至 ${esc(R.asOf)}。评价逐字摘自我们的 Carousell 主页（保留英文原文），可点击上方链接查看全部。` : `Ratings as of ${esc(R.asOf)}. Reviews are copied word for word from our Carousell profile; follow the links above to read them all.`}</p>`;
}

/**
 * "Recent jobs" gallery. Only photos marked `sample: false` in assets.mjs are published, so sample placeholders
 * are never shown as completed work. `preview: true` (or SHOW_SAMPLE_PROJECTS=1 at build time) also shows the
 * samples, each with its visible "Sample photo" label, for checking the layout locally.
 * @param {{ lang?: 'en'|'zh', preview?: boolean }} [opts]
 */
export function jobGallery({ lang = 'en', preview = process.env.SHOW_SAMPLE_PROJECTS === '1' } = {}) {
  const zh = lang === 'zh';
  const items = JOB_PHOTOS.filter((j) => hasImage(j.image) && (preview || !IMAGES[j.image].sample));
  if (!items.length) return '';
  return `<h3 class="gallery-title">${zh ? '近期案例' : 'Recent jobs'}</h3><div class="grid gallery">${items.map((j) => `<div class="gallery-item">${picture(j.image, { lang, sizes: '(min-width: 960px) 300px, (min-width: 600px) 45vw, 92vw' })}<p class="gallery-cap">${esc(zh && j.captionZh ? j.captionZh : j.caption)}</p></div>`).join('')}</div>`;
}

export function related(links, lang = 'en') {
  return `<nav class="related" aria-label="${lang === 'zh' ? '相关页面' : 'Related pages'}"><h2 class="h-sm">${lang === 'zh' ? '相关页面' : 'Related'}</h2><ul>${links.map(([t, h]) => `<li><a href="${h}">${esc(t)}</a></li>`).join('')}</ul></nav>`;
}

export function tiles(items) {
  return `<ul class="grid tiles">${items.map(([t, d, h]) => `<li><a class="tile" href="${h}"><strong>${esc(t)}</strong><span>${esc(d)}</span></a></li>`).join('')}</ul>`;
}

/** @param {string} h @param {string} [p] @param {'en'|'zh'} [lang] */
export const ctaBand = (h, p, lang = 'en') => `<section class="section tone-dark cta-band"><div class="wrap narrow center"><h2>${esc(h)}</h2>${p ? `<p class="lead">${esc(p)}</p>` : ''}${ctaGroup({ lang })}</div></section>`;
