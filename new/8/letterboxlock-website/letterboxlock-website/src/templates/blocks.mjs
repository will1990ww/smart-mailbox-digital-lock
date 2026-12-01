import { SITE, PRODUCTS, PRICING, REVIEWS, JOBS, TOWNS, COLOURS_ZH, byId, priceRange } from '../data/site.mjs';
import { T } from '../content/strings.mjs';
import { esc, waHref } from './layout.mjs';

const IMG = '/assets/img/';
const L = (lang, en, zh) => (lang === 'zh' ? zh : en);
const colourName = (c, lang) => (lang === 'zh' ? COLOURS_ZH[c] : c);
const pName = (p, lang) => p[lang]?.name || p.en.name;
const pTxt = (p, lang, k) => (p[lang] || p.en)[k];
const productUrl = (p, lang) => (lang === 'zh' ? '/zh' : '') + `/products/${p.slug}/`;

/* CTA button: {label, href | wa:'quote', style:'primary|wa|light|dark|outline|ghost', ev} */
export const btn = (c, lang, extra = '') => {
  const t = T[lang];
  const href = c.wa ? waHref(t.wa[c.wa] + (c.waSuffix || '')) : c.href;
  const ext = c.wa ? ' target="_blank" rel="noopener"' : '';
  return `<a class="btn btn-${c.style || 'primary'}${c.wide ? ' btn-wide' : ''}${extra}" href="${esc(href)}"${c.wa ? ` data-wa="${c.wa}"` : ''}${ext}${c.ev ? ` data-ev="${c.ev}"` : ''}>${c.icon ? `<svg class="i"><use href="#i-${c.icon}"/></svg>` : ''}${esc(c.label)}</a>`;
};
const ctaRow = (ctas, lang) => `<div class="cta-row">${ctas.map(c => btn({ wide: true, ...c }, lang)).join('')}</div>`;

/* Full-bleed hero panel */
export function panel(b, lang, first = false) {
  const H = first ? 'h1' : 'h2';
  const pic = b.img ? `<picture><source type="image/webp" srcset="${IMG}hero/${b.img}-768.webp 768w, ${IMG}hero/${b.img}-1536.webp 1536w" sizes="100vw"><img src="${IMG}hero/${b.img}-1536.webp" alt="${esc(b.alt || '')}" width="1536" height="1024" ${first ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></picture>` : '';
  return `<section class="panel ${b.theme === 'dark' ? 'on-dark' : 'on-light'}${b.short ? ' short' : ''}"${b.id ? ` id="${b.id}"` : ''} data-theme="${b.theme || 'light'}">
  ${pic}<div class="shade"></div>
  <div class="panel-top">${b.kicker ? `<p class="kicker">${esc(b.kicker)}</p>` : ''}<${H}>${esc(b.h)}</${H}>${b.sub ? `<p class="sub">${b.sub}</p>` : ''}</div>
  <div class="panel-bottom">${b.stats ? `<ul class="stats">${b.stats.map(([v, l]) => `<li><b>${esc(v)}</b><span>${esc(l)}</span></li>`).join('')}</ul>` : ''}
    ${b.ctas ? ctaRow(b.ctas, lang) : ''}${b.assure ? `<ul class="assure">${T[lang].assure.map(a => `<li>${esc(a)}</li>`).join('')}</ul>` : ''}</div>
</section>`;
}

/* Content page header */
export function phead(page, b) {
  const t = T[page.lang];
  const crumbs = page.crumbs && page.crumbs.length > 1 ? `<nav class="crumbs" aria-label="Breadcrumb"><ol>${page.crumbs.map(([n, p], i) => i === page.crumbs.length - 1 ? `<li aria-current="page">${esc(n)}</li>` : `<li><a href="${p}">${esc(n)}</a></li>`).join('')}</ol></nav>` : '';
  return `<header class="phead"><div class="narrow">${crumbs}<h1>${esc(b.h1 || page.h1)}</h1>${b.lead ? `<p class="lead">${b.lead}</p>` : ''}
  ${b.ctas ? ctaRow(b.ctas, page.lang) : ''}${b.assure !== false && b.ctas ? `<ul class="assure">${t.assure.map(a => `<li>${esc(a)}</li>`).join('')}</ul>` : ''}
  <p class="updated">${t.updated} <time datetime="${SITE.updated}">${SITE.updated}</time></p></div></header>`;
}

export const promise = (lang) => `<div class="wrap"><div class="promise">${T[lang].promise.map(([b, s]) => `<div><b>${esc(b)}</b><span>${esc(s)}</span></div>`).join('')}</div></div>`;

const secOpen = (b) => `<section class="sec${b.tone ? ' sec-' + b.tone : ''}"${b.id ? ` id="${b.id}"` : ''}><div class="${b.narrow ? 'narrow' : 'wrap'}">${b.h ? `<div class="sec-head">${b.eyebrow ? `<p class="eyebrow">${esc(b.eyebrow)}</p>` : ''}<h2>${esc(b.h)}</h2>${b.p ? `<p>${b.p}</p>` : ''}</div>` : ''}`;
const secClose = '</div></section>';

/* Product card */
export function pcard(p, lang) {
  const t = T[lang];
  const sel = p.colours.length > 1 ? `<label class="sr-only" for="col-${p.id}">${t.colour}</label><select class="inp" id="col-${p.id}" data-colour-for="${p.id}">${p.colours.map(c => `<option value="${c}">${colourName(c, lang)}</option>`).join('')}</select>` : '';
  return `<article class="pcard rv" id="${p.id}" data-top="${p.top ? 1 : 0}" data-cat="${p.cat}" data-power="${p.power}">
  <div class="ph"><div class="tags">${p.popular ? `<span class="tag pop">${t.popular}</span>` : ''}<span class="tag">${p.power === 'none' ? t.noBattery : t.battery}</span></div>
    <img src="${IMG}gallery/${p.img}" alt="${esc(pName(p, lang))}" width="600" height="450" loading="lazy" decoding="async"></div>
  <div class="bd"><span class="code">${p.id}</span><h3><a href="${productUrl(p, lang)}" style="text-decoration:none">${esc(pName(p, lang))}</a></h3><p class="sh">${esc(pTxt(p, lang, 'short'))}</p>
    <ul class="meta"><li><b>S$${p.price}</b><span>${t.installed}</span></li><li><b>${esc(p.digits ?? '—')}</b><span>${t.digits}</span></li><li><b>${p.colours.map(c => `<span class="sw sw-${c.toLowerCase()}" title="${colourName(c, lang)}"></span>`).join('')}</b><span>${t.colour}</span></li></ul>
    ${sel}
    <div class="acts"><a class="btn btn-ghost" href="${productUrl(p, lang)}">${t.details}<span class="sr-only">: ${esc(pName(p, lang))}</span></a><button type="button" class="btn btn-primary" data-add="${p.id}" data-ev="add_to_cart">${t.addOrder}</button></div>
  </div></article>`;
}

export function products(b, lang) {
  const t = T[lang];
  const list = PRODUCTS.filter(p => !b.filter || b.filter === 'all' || (b.filter === 'nobattery' ? p.power === 'none' : p.cat === b.filter));
  const filters = b.filters ? `<div class="filters" role="group" aria-label="Filter">${t.filters.map(([k, l], i) => `<button type="button" data-filter="${k}" aria-pressed="${i === 0}">${esc(l)}</button>`).join('')}</div><p class="sr-only" role="status" data-filter-status></p>` : '';
  const ask = b.ask ? `<article class="pcard ask" data-top="1" data-cat="any" data-power="any"><h3>${esc(t.askTitle)}</h3><p class="sh" style="margin:8px 0 16px">${esc(t.askBody)}</p>${btn({ label: t.askCta, wa: 'custom', style: 'wa', ev: 'wa_custom' }, lang)}</article>` : '';
  return secOpen(b) + filters + `<div class="products${b.filters ? ' top-only' : ''}" data-products>${list.map(p => pcard(p, lang)).join('')}${ask}</div>` +
    (b.filters ? `<p class="center" style="margin-top:26px"><button type="button" class="btn btn-ghost" data-show-all aria-expanded="false">${t.showAll}</button></p>` : '') + secClose;
}

export function compare(b, lang) {
  const t = T[lang];
  const rows = PRODUCTS.map(p => `<tr><th scope="row"><a href="${productUrl(p, lang)}">${p.id} ${esc(pName(p, lang))}</a></th><td><b>S$${p.price}</b></td><td>${esc(pTxt(p, lang, 'access'))}</td><td>${p.power === 'none' ? t.noBattery : t.battery}</td><td>${esc(p.digits ?? '—')}</td><td>${esc(pTxt(p, lang, 'backup'))}</td></tr>`).join('');
  return secOpen(b) + `<div class="tbl-wrap" tabindex="0" role="region" aria-label="${esc(b.h || 'Comparison')}"><table class="tbl"><thead><tr><th scope="col">${t.code}</th><th scope="col">${L(lang, 'Installed from', '含安装价')}</th><th scope="col">${t.access}</th><th scope="col">${t.power}</th><th scope="col">${t.digits}</th><th scope="col">${t.backup}</th></tr></thead><tbody>${rows}</tbody></table></div>` + (b.after || '') + secClose;
}

export function extras(b, lang) {
  const P = PRICING;
  const inc = L(lang, ['Your chosen letterbox lock', 'Removal of the old lock', 'Professional fitting, alignment and testing', 'Code set up with you, or keys handed over', '1-year warranty on lock and installation', 'No call-out, attendance or transport fee'],
    ['您选择的信箱锁', '拆除旧锁', '专业安装、对位和测试', '与您一起设定密码，或交付钥匙', '锁和安装保修 1 年', '不收上门费、出勤费或交通费']);
  const ex = L(lang, [[`Lost-key opening`, `+S$${P.lostKeyPerUnit} / unit`, `Only if the mailbox is locked and you have no key. Typical open-and-replace starts at S$${priceRange().low + P.lostKeyPerUnit}.`],
    [`Urgent installation`, `+S$${P.urgentPerVisit} / visit`, 'Special trip outside our planned route, any hour. Stated in writing before we travel.'],
    [`Jammed or seized lock`, `From S$${P.jammedFromPerUnit}`, 'Assessed and quoted in writing. Often a service job, not a replacement.'],
    ['Damaged door, non-standard box', 'Quoted first', 'Custom, imported or landed mailboxes may need a different solution.']],
    [['丢失钥匙开锁', `每个单位 +S$${P.lostKeyPerUnit}`, `仅限信箱已锁住且没有钥匙的情况。一般开锁加换锁 S$${priceRange().low + P.lostKeyPerUnit} 起。`],
    ['紧急安装', `每次上门 +S$${P.urgentPerVisit}`, '计划路线以外的专程上门，任何时段。出发前以书面说明。'],
    ['锁卡住或锈死', `S$${P.jammedFromPerUnit} 起`, '评估后书面报价，很多时候只需维修。'],
    ['门板损坏、非标准信箱', '先报价', '订制、进口或有地住宅信箱可能需要不同方案。']]);
  return secOpen(b) + `<div class="grid g2"><div class="tile" style="cursor:default"><h3>${L(lang, 'Every price includes', '每个价格都包含')}</h3><ul class="ticks">${inc.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
  <div class="tile" style="cursor:default"><h3>${L(lang, 'Charged only if it applies', '仅在适用时收费')}</h3>${ex.map(([a, b2, c]) => `<p style="margin:.6em 0 0"><b style="color:var(--ink);font-weight:500">${esc(a)}: ${esc(b2)}</b><br><span class="fine">${esc(c)}</span></p>`).join('')}</div></div>` + secClose;
}

export const steps = (b, lang) => secOpen(b) + `<ol class="steps">${b.items.map(([h, s]) => `<li><b>${esc(h)}</b><span>${esc(s)}</span></li>`).join('')}</ol>` + (b.ctas ? `<div style="margin-top:32px">${ctaRow(b.ctas, lang)}</div>` : '') + secClose;

export const tiles = (b, lang) => secOpen(b) + `<div class="grid ${b.cols || 'g3'}">${b.items.map(x => x.situ ? `<button type="button" class="tile${x.dark ? ' dark' : ''}" data-situ="${x.situ}" data-ev="situ_${x.situ}"><h3>${esc(x.h)}</h3><span>${esc(x.p)}</span><span class="go">${esc(x.go)} →</span></button>` : `<a class="tile${x.dark ? ' dark' : ''}" href="${x.href}"><h3>${esc(x.h)}</h3><span>${esc(x.p)}</span>${x.go ? `<span class="go">${esc(x.go)} →</span>` : ''}</a>`).join('')}</div>` + secClose;

export const split = (b, lang) => `<section class="sec${b.tone ? ' sec-' + b.tone : ''}"${b.id ? ` id="${b.id}"` : ''}><div class="wrap split${b.rev ? ' rev' : ''}">
  <div class="prose">${b.eyebrow ? `<p class="eyebrow">${esc(b.eyebrow)}</p>` : ''}<h2>${esc(b.h)}</h2>${b.html}${b.ctas ? `<div class="cta-row" style="justify-content:flex-start;margin-top:20px">${b.ctas.map(c => btn(c, lang)).join('')}</div>` : ''}</div>
  <div class="media">${b.img ? `<img src="${b.img.startsWith('/') ? b.img : IMG + 'hero/' + b.img + '-768.webp'}" alt="${esc(b.alt || '')}" width="768" height="512" loading="lazy" decoding="async">` : ''}</div></div></section>`;

export const prose = (b) => secOpen({ ...b, narrow: true }) + `<div class="prose">${b.html}</div>` + secClose;

export const table = (b, lang) => secOpen(b) + `<div class="tbl-wrap" tabindex="0" role="region" aria-label="${esc(b.h || b.caption || 'Table')}"><table class="tbl">${b.caption ? `<caption class="sr-only">${esc(b.caption)}</caption>` : ''}<thead><tr>${b.head.map((h, i) => `<th scope="col"${b.us === i ? ' class="us"' : ''}>${esc(h)}</th>`).join('')}</tr></thead><tbody>${b.rows.map(r => `<tr>${r.map((c, i) => i === 0 ? `<th scope="row">${c}</th>` : `<td${b.us === i ? ' class="us"' : ''}>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>${b.after || ''}` + secClose;

export function reviews(b, lang) {
  const t = T[lang], R = SITE.ratings;
  const badge = (href, icon, v, label, ev) => `<a class="badge" href="${href}" target="_blank" rel="noopener" data-ev="${ev}"><svg class="i"><use href="#i-${icon}"/></svg><span><b>${v}</b> <span class="stars" aria-hidden="true">★★★★★</span><small>${label}</small></span></a>`;
  return secOpen(b) + `<div class="badges">${badge(SITE.links.google, 'google', R.google.value.toFixed(1), `${R.google.count} ${t.googleReviews}`, 'google_reviews')}${badge(SITE.links.carousell, 'carousell', R.carousell.value, `${R.carousell.count} ${t.carousellReviews}`, 'carousell_reviews')}</div>
  <div class="reviews">${REVIEWS.slice(0, b.limit || 6).map(r => `<figure class="review rv"><span class="stars" role="img" aria-label="5/5">★★★★★</span><blockquote lang="en"><p>${esc(r.text)}</p></blockquote><div class="who"><span><b>${esc(r.who)}</b>${esc(r.job)}</span></div><figcaption class="src"><svg class="i"><use href="#i-carousell"/></svg>${t.reviewsVerified} · <time datetime="${r.date}">${r.dateLabel}</time></figcaption></figure>`).join('')}</div>
  <p class="fine center" style="margin-top:22px">${esc(t.reviewNote(R.asOf))} <a class="link" href="${SITE.links.google}" target="_blank" rel="noopener" data-ev="write_review">${t.leaveReview}</a></p>` + secClose;
}

export function gallery(b, lang) {
  const jobs = b.town ? JOBS.filter(j => j.town === b.town) : JOBS;
  return secOpen(b) + `<div class="gallery">${jobs.map(j => {
    const cap = L(lang, `${j.type} · ${j.town} · ${j.home}`, `${j.typeZh} · ${(TOWNS.find(x => x.en === j.town) || {}).zh || j.town} · ${j.home === 'HDB' ? '组屋' : '公寓'}`);
    return `<figure class="rv"><button type="button" data-lightbox="${IMG}gallery/${j.img}" data-cap="${esc(cap)}" aria-label="${esc(cap)}"><img src="${IMG}gallery/${j.img}" alt="${esc(lang === 'en' ? j.alt : cap)}" width="400" height="400" loading="lazy" decoding="async"></button><figcaption><b>${esc(cap.split(' · ')[0])}</b>${esc(cap.split(' · ').slice(1).join(' · '))}</figcaption></figure>`;
  }).join('')}</div>` + secClose;
}

export function faq(b, lang, faqs) {
  const t = T[lang], collapse = faqs.length > 6 && b.collapse !== false;
  return secOpen({ ...b }) + `<div class="faq${collapse ? ' collapsed' : ''}" data-faq>${faqs.map(([q, a], i) => `<details${i === 0 ? ' open' : ''}${i >= 6 ? ' class="more"' : ''}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>${collapse ? `<p class="center" style="margin-top:22px"><button type="button" class="btn btn-ghost" data-faq-more aria-expanded="false">${t.faqMore}</button></p>` : ''}` + secClose;
}

export const related = (b, lang) => secOpen({ ...b, h: b.h || T[lang].related }) + `<div class="related">${b.links.map(([l, h]) => `<a href="${h}">${esc(l)}</a>`).join('')}</div>` + secClose;

export function areas(b, lang, publishedTowns) {
  const t = T[lang];
  return secOpen(b) + `<div class="mrt"><label for="mrtSearch" class="field" style="text-align:center">${t.mrtLabel}<input type="search" id="mrtSearch" list="mrtList" placeholder="${esc(t.mrtPh)}" autocomplete="off" enterkeyhint="search"></label><datalist id="mrtList"></datalist><p class="mrt-out center" id="mrtOut" role="status" aria-live="polite"></p></div>
  <ul class="towns">${TOWNS.map(x => publishedTowns.includes(x.slug) ? `<li><a href="/letterbox-lock-${x.slug}/">${esc(L(lang, x.en, x.zh))}</a></li>` : `<li>${esc(L(lang, x.en, x.zh))}</li>`).join('')}</ul>` + secClose;
}

export const band = (b, lang) => `<section class="sec sec-dark center"${b.id ? ` id="${b.id}"` : ''}><div class="narrow"><h2>${esc(b.h)}</h2>${b.p ? `<p style="margin-bottom:26px">${b.p}</p>` : ''}${ctaRow(b.ctas, lang)}<ul class="assure">${T[lang].assure.map(a => `<li>${esc(a)}</li>`).join('')}</ul></div></section>`;

/* ----------------------------------------------------------- Configurator */
export function configurator(page) {
  const lang = page.lang, t = T[lang], P = PRICING;
  const z = (en, zh) => L(lang, en, zh);
  const first = byId.P2;
  return `<div class="cfg">
  <div class="cfg-media" aria-live="polite"><img data-cfg-img src="${IMG}gallery/${first.img}" alt="${esc(pName(first, lang))}" width="1200" height="900">
    <div class="cap"><b data-cfg-name>${esc(pName(first, lang))}</b><span data-cfg-short>${esc(pTxt(first, lang, 'short'))}</span></div></div>
  <div class="cfg-panel">
    <h1>${esc(page.h1)}</h1>
    <p class="intro">${z('Pay nothing now. We confirm the fit from your photo and the price in writing.', '现在无需付款。我们根据您的照片确认尺寸，并以书面确认价格。')}</p>

    <div class="quiz"><h2>${z('Help me choose', '帮我选')}</h2>
      <form id="quiz">
        <div class="q"><p>${z('Open it with', '开锁方式')}</p><div class="chips">${[['code', z('Code', '密码')], ['digital', z('Keypad', '触摸键盘')], ['key', z('Key', '钥匙')]].map(([v, l], i) => `<label><input type="radio" name="q1" value="${v}"${i ? '' : ' checked'}><span>${l}</span></label>`).join('')}</div></div>
        <div class="q"><p>${z('Mailbox location', '信箱位置')}</p><div class="chips">${[['indoor', z('HDB / condo lobby', '组屋 / 公寓大堂')], ['outdoor', z('Outdoor / gate', '户外 / 门柱')]].map(([v, l], i) => `<label><input type="radio" name="q2" value="${v}"${i ? '' : ' checked'}><span>${l}</span></label>`).join('')}</div></div>
        <div class="q"><p>${z('Most important', '最看重')}</p><div class="chips">${[['price', z('Best value', '最划算')], ['backup', z('Backup if I forget', '忘记密码有备用')], ['security', z('Max security', '最高安全')], ['easy', z('Easy to turn', '容易转')]].map(([v, l], i) => `<label><input type="radio" name="q3" value="${v}"${i ? '' : ' checked'}><span>${l}</span></label>`).join('')}</div></div>
      </form>
      <p class="quiz-out" data-quiz-out aria-live="polite"></p>
    </div>

    <form id="orderForm" novalidate>
      <fieldset class="cfg-sec"><legend>${z('Choose your lock', '选择锁款')}</legend>
        ${PRODUCTS.map(p => `<label class="opt"><input type="radio" name="model" value="${p.id}"${p.id === 'P2' ? ' checked' : ''}><span><span><b>${p.id} · ${esc(pName(p, lang))}</b><small>${p.power === 'none' ? t.noBattery : t.battery}${p.digits ? ` · ${p.digits} ${z('digits', '位')}` : ''}</small></span><span class="pr">S$${p.price}</span></span></label>`).join('')}
      </fieldset>
      <fieldset class="cfg-sec"><legend>${t.colour}</legend><div class="colours" data-colours></div><p class="colour-name" data-colour-name></p></fieldset>
      <div class="cfg-sec"><h2>${z('Quantity', '数量')}</h2>
        <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap"><span class="qty"><button type="button" data-qty="-1" aria-label="${z('Decrease', '减少')}">−</button><output data-qty-out>1</output><button type="button" data-qty="1" aria-label="${z('Increase', '增加')}">+</button></span>
        <button type="button" class="btn btn-ghost btn-sm" data-add-current>${z('+ Add to list (several locks)', '+ 加入列表（多把锁）')}</button></div>
        <ul class="cart" data-cart style="margin-top:14px"></ul><p class="cart-empty" data-cart-empty hidden>${z('Your list is empty. The lock selected above will be ordered.', '列表为空，将按上方所选锁款下单。')}</p>
      </div>
      <fieldset class="cfg-sec"><legend>${z('Mailbox right now', '信箱目前状况')}</legend>
        ${[['OPEN_WITH_KEY', z('Open, key or code available', '可开启，有钥匙或密码'), ''], ['LOST_KEY_LOCKED', z('Locked, key lost', '已锁住，钥匙丢失'), `+S$${P.lostKeyPerUnit}/${z('unit', '个')}`], ['DAMAGED_OR_JAMMED', z('Jammed or damaged', '卡住或损坏'), `${z('from', '起')} +S$${P.jammedFromPerUnit}`], ['NEW_MAILBOX', z('New mailbox, no lock yet', '新信箱，尚未装锁'), '']].map(([v, l, pr], i) => `<label class="opt"><input type="radio" name="access" value="${v}"${i ? '' : ' checked'}><span><b>${l}</b><span class="pr">${pr}</span></span></label>`).join('')}
      </fieldset>
      <fieldset class="cfg-sec"><legend>${z('When', '时间')}</legend>
        <label class="opt"><input type="radio" name="schedule" value="STANDARD" checked><span><span><b>${z('Standard', '标准')}</b><small>${z('Next route through your area, usually within a day or two', '随下一趟经过您地区的路线，一般一两天内')}</small></span><span class="pr">${z('Free', '免费')}</span></span></label>
        <label class="opt"><input type="radio" name="schedule" value="URGENT"><span><span><b>${z('Urgent, any hour', '紧急，任何时段')}</b><small>${z('Special trip, subject to availability', '专程上门，视情况安排')}</small></span><span class="pr">+S$${P.urgentPerVisit}</span></span></label>
      </fieldset>
      <div class="cfg-sec"><h2>${z('Where', '地点')}</h2>
        <label class="field">${z('Postal code', '邮编')} <span class="hint">${z('(6 digits, or the first 2)', '（6 位数，或前 2 位）')}</span><input id="postal" inputmode="numeric" autocomplete="postal-code" maxlength="6" placeholder="${z('e.g. 520123 or 52', '例如 520123 或 52')}" aria-describedby="err-postal"><span class="err" id="err-postal"></span></label>
        <div class="two"><label class="field">${z('Block', '座号')} <span class="hint">${z('(optional)', '（选填）')}</span><input id="block" autocomplete="off" maxlength="8" placeholder="123A"></label><label class="field">${z('Unit', '单位号')} <span class="hint">${z('(optional)', '（选填）')}</span><input id="unit" autocomplete="off" maxlength="12" placeholder="12-345"></label></div>
        <div class="consent" data-auth hidden><input type="checkbox" id="auth" aria-describedby="err-auth"><label for="auth">${z('I am the resident, owner, tenant or an authorised person for this mailbox, and I understand proof will be sighted on site before it is opened.', '我确认我是此信箱的住户、屋主、租户或获授权人士，并了解开锁前须在现场出示证明。')}</label></div><span class="err" id="err-auth"></span>
        <p class="fine" style="margin-top:12px">${z('Privacy: only the 2-digit postal sector goes into the WhatsApp message. Your block, unit and full postal code are never put in a link; use “Copy address” and paste them in the chat.', '隐私：WhatsApp 信息只包含 2 位数邮区。座号、单位号和完整邮编绝不放入链接；请用“复制地址”后粘贴到对话中。')} <a class="link" href="/privacy-policy/">${z('Privacy Policy', '隐私政策')}</a></p>
        <button type="button" class="btn btn-ghost btn-sm" data-copy-address>${z('Copy address', '复制地址')}</button>
      </div>
      <div class="summary" data-summary aria-live="polite"></div>
      <p class="err" data-form-err role="alert"></p>
      <div class="paybar"><div class="amt"><b data-total>S$${first.price}</b><span>${z('Estimate · pay after it works', '估价 · 装好确认后才付款')}</span></div><button type="submit" class="btn btn-wa" data-ev="wa_order"><svg class="i"><use href="#i-wa"/></svg>${z('Send order', '发送订单')}</button></div>
    </form>
  </div>
</div>`;
}
