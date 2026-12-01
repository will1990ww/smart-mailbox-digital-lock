// Reusable page sections. Every function takes the render context `c`.
import { html, raw, icon, esc } from './html.mjs';
import { ZH_PRODUCTS, ZH_FAQ } from './i18n.mjs';

const P = (c, x) => (c.zh ? { ...x, ...ZH_PRODUCTS[x.id] } : x);
const money = n => `S$${n}`;

/* ---------- chrome ---------- */
export const brand = (c, light = false) => html`
<a class="brand${light ? ' brand-light' : ''}" href="${c.L('')}" aria-label="${c.site.business.name} — ${c.t.home}">
  <svg class="mark" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="7" fill="${light ? '#1e293b' : '#0b1220'}"/><rect x="7" y="9" width="18" height="15" rx="2" fill="none" stroke="#fff" stroke-width="2"/><rect x="10" y="12" width="9" height="2" rx="1" fill="#fff"/><circle cx="20" cy="19" r="2.2" fill="#22c55e"/></svg>
  <span><strong>LETTERBOX LOCK</strong><small>${c.t.brandSmall}</small></span>
</a>`;

export const header = c => {
  const b = c.site.business;
  return html`
<a class="skip" href="#main">${c.t.skip}</a>
<p class="top">${c.t.topbar}</p>
<header class="header">
  <div class="wrap nav">
    ${brand(c)}
    <nav class="links" id="primary-nav" aria-label="Primary">
      ${c.t.nav.map(([h, l]) => html`<a href="${c.L(h)}">${l}</a>`)}
      <a class="nav-lang" href="${c.otherLangHref}" hreflang="${c.zh ? 'en-SG' : 'zh-SG'}" lang="${c.zh ? 'en' : 'zh'}" data-ev="lang_switch">${c.t.otherLang}</a>
    </nav>
    <div class="actions">
      <a class="btn btn-white" href="tel:${b.phoneE164}" data-ev="call_header">${icon('phone')}<span>${b.phoneDisplay}</span></a>
      <a class="btn btn-green" href="${c.wa(c.msg.quote)}" target="_blank" rel="noopener" data-ev="wa_header">${icon('wa')}<span>${c.t.whatsapp}</span></a>
    </div>
    <a class="btn btn-dark header-order" href="${c.L('#order')}" data-ev="order_header">${icon('lock')}<span>${c.t.order}</span></a>
    <button class="menu" type="button" aria-label="${c.t.menu}" aria-expanded="false" aria-controls="primary-nav"><span></span><span></span><span></span></button>
  </div>
</header>`;
};

export const footer = c => {
  const b = c.site.business, t = c.t;
  const svc = [['products/', 'All 9 letterbox locks & prices'], ['letterbox-lock-price/', 'Letterbox lock replacement cost'], ['letterbox-lock-replacement/', 'Letterbox lock replacement'],
    ['letterbox-lock-installation/', 'Letterbox & mailbox lock installation'], ['digital-letterbox-lock/', 'Digital letterbox locks (touch-PIN)'], ['no-battery-letterbox-lock/', 'No-battery combination locks'],
    ['24-hour-letterbox-locksmith/', '24-hour letterbox locksmith'], ['lost-letterbox-key/', 'Lost letterbox key'], ['hdb-letterbox-lock/', 'HDB letterbox lock replacement'],
    ['bto-letterbox-lock/', 'BTO letterbox lock'], ['condo-mailbox-lock/', 'Condo & MCST mailbox locks'], ['mailbox-lock-replacement/', 'Landed & outdoor mailbox locks'],
    ['interior-designers-developers/', 'Interior designers, developers & trade'], ['group-letterbox-lock-replacement/', 'Bulk letterbox lock replacement']];
  const guides = [['compatibility-guide/', 'Will it fit? Compatibility guide'], ['repair-or-replace/', 'Repair or replace your lock?'], ['about/', 'About us'], ['#areas', 'Service areas'], ['#reviews', 'Customer reviews']];
  const legal = [['warranty/', 'Warranty'], ['terms/', 'Terms of service'], ['cancellation/', 'Cancellation'], ['privacy-policy/', 'Privacy Policy (PDPA)']];
  return html`
<footer class="footer">
  <div class="wrap footer-grid">
    <div>
      ${brand(c, true)}
      <p>${t.footAbout}</p>
      <p class="hours">${icon('clock')} ${c.zh ? '全年无休，24 小时营业' : b.hours} · <a href="tel:${b.phoneE164}">${b.phoneDisplay}</a></p>
      <p>${t.payment}</p>
      ${b.uen ? html`<p>UEN ${b.uen}</p>` : ''}
      <p class="foot-social"><a href="${b.carousellUrl}" target="_blank" rel="noopener">${icon('carousell')} Carousell</a><a href="${b.googleReviewsUrl}" target="_blank" rel="noopener">${icon('google')} Google</a><a href="${c.otherLangHref}" lang="${c.zh ? 'en' : 'zh'}">${c.t.otherLang}</a></p>
    </div>
    <nav aria-label="${t.footServices}"><strong>${t.footServices}</strong>${svc.map(([h, l]) => html`<a href="${c.L(h)}">${l}</a>`)}</nav>
    <nav aria-label="${t.footGuides}"><strong>${t.footGuides}</strong>${guides.map(([h, l]) => html`<a href="${c.L(h.startsWith('#') ? h : h)}">${l}</a>`)}</nav>
    <nav aria-label="${t.footLegal}"><strong>${t.footLegal}</strong>
      <a href="tel:${b.phoneE164}" data-ev="call_footer">${t.call} ${b.phoneDisplay}</a>
      <a href="${c.wa(c.msg.quote)}" target="_blank" rel="noopener" data-ev="wa_footer">WhatsApp</a>
      ${legal.map(([h, l]) => html`<a href="${c.L(h)}">${l}</a>`)}
    </nav>
  </div>
  <p class="copy">${t.copyright(c.year, b.name)}</p>
</footer>
<nav class="sticky-mobile" aria-label="Quick contact">
  <a href="tel:${b.phoneE164}" data-ev="call_sticky">${icon('phone')} ${t.call}</a>
  <a href="${c.wa(c.msg.quote)}" target="_blank" rel="noopener" data-ev="wa_sticky">${icon('wa')} ${t.whatsapp}</a>
  <a class="sm-order" href="${c.L('#order')}" data-ev="order_sticky">${icon('lock')} ${t.order}<span class="sm-count" data-order-count hidden>0</span></a>
</nav>
<div class="toast" id="toast" role="status" aria-live="polite" hidden></div>`;
};

export const crumbs = (c, items) => html`
<nav class="crumbs" aria-label="Breadcrumb"><a href="${c.L('')}">${c.t.home}</a>${items.map(([h, l], i) => i === items.length - 1
  ? html` <span aria-hidden="true">›</span> <span aria-current="page">${l}</span>`
  : html` <span aria-hidden="true">›</span> <a href="${c.L(h)}">${l}</a>`)}</nav>`;

/* ---------- product catalogue ---------- */
export const productCard = (c, x0, { headingLevel = 3 } = {}) => {
  const x = P(c, x0), t = c.t, col = c.site.colours;
  const H = `h${headingLevel}`;
  return html`
<article class="prod" id="${x.id}" data-cats="${x.cats.join(' ')}" data-power="${x.power}">
  <div class="thumb">
    ${x.popular ? html`<span class="tag tag-pop">${t.popular}</span>` : ''}
    <span class="tag ${x.power === 'none' ? 'tag-none' : 'tag-batt'}">${x.power === 'none' ? t.noBattery : t.battery}</span>
    <img src="${c.A(x.img)}" alt="${x0.alt}" width="600" height="600" loading="lazy" decoding="async">
  </div>
  <div class="body">
    <span class="code">${x.id}</span>
    ${raw(`<${H}>`)}${x.name}${raw(`</${H}>`)}
    <p>${x.blurb}</p>
    <p class="best-for"><strong>${t.bestFor}</strong> ${x.bestFor}</p>
    <ul class="feat">${x.feats.map(f => html`<li>${f}</li>`)}</ul>
    <div class="foot">
      <div class="price"><small>${t.installedFrom}</small><strong>${money(x.price)}</strong></div>
      <div class="swatches">${x.colours.map(k => html`<span class="sw" style="--c:${col[k].hex}" title="${col[k].label}"></span>`)}<span class="sr-only">${x.colours.map(k => col[k].label).join(', ')}</span></div>
    </div>
    <div class="add-row">
      <label class="sr-only" for="col-${x.id}-${c.uid}">${t.colourFor} ${x.name}</label>
      <select id="col-${x.id}-${c.uid}" data-card-colour="${x.id}"${x.colours.length === 1 ? raw(' disabled') : ''}>${x.colours.map(k => html`<option value="${k}">${col[k].label}</option>`)}</select>
      <button type="button" class="btn btn-blue" data-add="${x.id}" data-ev="add_to_order">${t.addToOrder}</button>
    </div>
    ${c.path === 'products/' ? '' : html`<a class="card-link" href="${c.L('products/#' + x.id)}">${t.specs.replace(' →', '')}<span class="sr-only"> — ${x.name}</span> →</a>`}
  </div>
</article>`;
};

export const askCard = c => html`
<article class="prod prod-ask">
  <div class="body">
    <span class="code">${c.t.askCode}</span>
    <h3>${c.t.askTitle}</h3>
    <p>${c.t.askBody}</p>
    <ul class="feat">${c.t.askList.map(f => html`<li>${f}</li>`)}</ul>
    <a class="btn btn-green btn-block" href="${c.wa(c.msg.custom)}" target="_blank" rel="noopener" data-ev="wa_custom">${icon('wa')} ${c.t.askBtn}</a>
  </div>
</article>`;

export const productGrid = (c, ids = null, { filters = true, ask = true } = {}) => {
  const list = c.site.products.filter(p => !ids || ids.includes(p.id));
  return html`
${filters ? html`<div class="filter-row" role="group" aria-label="${c.t.filterGroup}">${c.t.filters.map(([k, l], i) => html`<button type="button" data-filter="${k}" aria-pressed="${i === 0}">${l}</button>`)}</div>
<p class="sr-only" data-filter-status role="status" aria-live="polite"></p>` : ''}
<div class="catalog-grid" data-product-grid>
  ${list.map(x => productCard(c, x))}
  ${ask ? askCard(c) : ''}
</div>`;
};

/* ---------- compare + costs ---------- */
export const compare = (c, ids = null) => {
  const list = c.site.products.filter(p => !ids || ids.includes(p.id)), t = c.t;
  return html`
<div class="cmp" data-compare-root>
  <fieldset class="cmp-bar"><legend class="sr-only">${t.cmpPick}</legend>
    ${list.map(x => html`<label class="cmp-opt"><input type="checkbox" data-compare="${x.id}"><span>${x.id}</span><span class="sr-only"> ${P(c, x).name}</span></label>`)}
    <button type="button" class="linkish" data-compare-reset>${t.reset}</button>
  </fieldset>
  <p class="cmp-note" data-compare-note role="status" aria-live="polite">${t.cmpPick}</p>
  <div class="table-scroll" tabindex="0" role="region" aria-label="${t.cmpCaption}">
    <table class="compare">
      <caption class="sr-only">${t.cmpCaption}</caption>
      <thead><tr>${t.cmpCols.map(h => html`<th scope="col">${h}</th>`)}</tr></thead>
      <tbody>${list.map(x => html`<tr data-row="${x.id}">
        <th scope="row"><a href="${c.path === 'products/' ? '#' + x.id : c.L('products/#' + x.id)}">${x.id} ${P(c, x).name}</a></th>
        <td><b>${money(x.price)}</b></td><td>${x.access}</td>
        <td><span class="pill ${x.power === 'none' ? 'pill-none' : 'pill-batt'}">${x.power === 'none' ? t.noBattery : t.battery}</span></td>
        <td>${x.digits}</td><td>${x.backup}</td></tr>`)}
      </tbody>
    </table>
  </div>
</div>`;
};

export const costs = c => {
  const t = c.t, b = c.site.business;
  return html`
<div class="cost-split">
  <div class="cost-card"><h3>${t.includesH}</h3><ul class="ticks">${t.includes.map((x, i) => html`<li>${x}${i === 4 && b.warrantyText ? ` — ${b.warrantyText}` : ''}</li>`)}</ul></div>
  <div class="cost-card"><h3>${t.extrasH}</h3>
    <dl class="extras">${t.extras.map(([a, v, n]) => html`<div><dt>${a}</dt><dd>${v}</dd><dd class="x-note">${n}</dd></div>`)}</dl>
  </div>
</div>
<p class="fine">${t.fine} ${c.path === 'letterbox-lock-price/' ? '' : html`<a href="${c.L('letterbox-lock-price/')}">${t.priceLink}</a>`}</p>`;
};

/* ---------- how it works ---------- */
export const how = (c, { extra = true } = {}) => {
  const t = c.t;
  return html`
<div class="flow-head">
  <div><h2 id="how-h">${t.howH}</h2><p class="section-intro">${t.howIntro}</p></div>
  <a class="btn btn-dark" href="${c.L('#order')}" data-ev="order_how">${icon('lock')} ${t.startOrder}</a>
</div>
<ol class="flow">${t.steps.map(([h, p, tag], i) => html`<li><span class="n" aria-hidden="true">${i + 1}</span><b>${h}</b><span>${p}</span><em class="${i === 4 ? 'tag-now' : ''}">${tag}</em></li>`)}</ol>
${extra ? html`<div class="two-col">
  <div class="panel"><h3>${t.schedH}</h3><p>${t.schedP}</p><ul class="ticks">${t.sched.map(([h, p]) => html`<li><b>${h}.</b> ${p}</li>`)}</ul></div>
  <div class="panel panel-accent"><h3>${icon('photo')} ${t.photoH}</h3><p>${t.photoP}</p>
    <p class="btn-row"><a class="btn btn-green" href="${c.wa(c.msg.quote)}" target="_blank" rel="noopener" data-ev="wa_photo">${icon('wa')} ${t.sendPhoto}</a> <a class="btn btn-outline" href="${c.L('compatibility-guide/')}">${t.willFit}</a></p></div>
</div>` : ''}`;
};

/* ---------- why / partners ---------- */
export const why = c => html`
<div class="why-grid">${c.t.why.map(([ic, h, p]) => html`<div class="why-card">${icon(ic)}<h3>${h}</h3><p>${p}</p></div>`)}</div>
<div class="operator-note"><div><h3>${c.t.opH}</h3><p>${c.t.opP}</p></div><ul class="ticks">${c.t.op.map(x => html`<li>${x}</li>`)}</ul></div>`;

export const partners = (c, { cta = true } = {}) => html`
<div class="partner-grid">${c.t.partners.map(([ic, h, p]) => html`<div class="partner-card">${icon(ic)}<h3>${h}</h3><p>${p}</p></div>`)}</div>
${cta ? html`<div class="partner-cta"><div><h3>${c.t.projectH}</h3><p>${c.t.projectP}</p></div>
  <a class="btn btn-green btn-lg" href="${c.wa(c.msg.project)}" target="_blank" rel="noopener" data-ev="wa_project">${icon('wa')} ${c.t.projectBtn}</a></div>` : ''}`;

/* ---------- reviews ---------- */
const fmtMonth = (ym, zh) => {
  if (!ym) return '';
  const [y, m] = ym.split('-').map(Number);
  return zh ? `${y} 年 ${m} 月` : new Date(Date.UTC(y, m - 1, 1)).toLocaleString('en-SG', { month: 'short', year: 'numeric', timeZone: 'UTC' });
};
export const reviews = c => {
  const rv = c.rv, b = c.site.business, t = c.t, cr = rv.carousell, g = rv.google;
  return html`
<div class="section-head">
  <div><p class="eyebrow">${t.reviewsEyebrow}</p><h2 id="reviews-h">${t.reviewsH}</h2><p class="section-intro">${t.reviewsIntro}</p></div>
  <div class="badges">
    <a class="r-badge" href="${b.carousellUrl}" target="_blank" rel="noopener" data-ev="carousell_reviews">${icon('carousell')}<span><b>${cr.rating}</b> <span class="stars" aria-hidden="true">★★★★★</span><small>${cr.count} reviews ${t.carousellBadge} · ${cr.years}+ yrs</small></span></a>
    <a class="r-badge" href="${b.googleReviewsUrl}" target="_blank" rel="noopener" data-ev="google_reviews">${icon('google')}<span>${g.rating ? html`<b>${g.rating}</b> <span class="stars" aria-hidden="true">★★★★★</span><small>${g.count} Google reviews</small>` : html`<b>${t.readGoogle}</b><small>Google Maps</small>`}</span></a>
  </div>
</div>
<div class="reviews-grid">${rv.reviews.map(r => html`
  <figure class="review">
    <div class="rv-top"><span class="av" aria-hidden="true">${r.author.slice(0, 1).toUpperCase()}</span>
      <span class="rv-who"><b>${r.author}</b><span>${r.job || ''}</span></span>
      ${r.rating ? html`<span class="stars" role="img" aria-label="${r.rating} / 5">${'★'.repeat(r.rating)}</span>` : ''}</div>
    <blockquote><p>${r.text}</p></blockquote>
    <figcaption class="rv-src">${icon(r.source === 'Google' ? 'google' : 'carousell')} ${t.reviewsVia} ${r.source}${r.date ? html` · <time datetime="${r.date}">${fmtMonth(r.date, c.zh)}</time>` : ''}</figcaption>
  </figure>`)}
</div>
<p class="review-src">${cr.note ? html`<small>* Carousell rating: ${cr.note}, ${cr.asOf}. </small>` : ''}<a href="${b.carousellUrl}" target="_blank" rel="noopener">${t.readCarousell} →</a> · <a href="${b.googleWriteReviewUrl || b.googleReviewsUrl}" target="_blank" rel="noopener" data-ev="write_review">${t.leaveReview}</a><br><small>${t.reviewNote}</small></p>`;
};

/* ---------- gallery ---------- */
export const gallery = (c, items = c.site.gallery) => html`
<div class="gallery-grid">${items.map(([f, alt, h, where]) => html`
  <figure class="cell-wrap">
    <button class="cell" type="button" data-src="${c.A('assets/img/gallery/' + f)}" data-cap="${h} · ${where}" aria-label="${c.t.enlarge} ${alt}">
      <img src="${c.A('assets/img/gallery/' + f)}" alt="${alt}" width="800" height="800" loading="lazy" decoding="async">
    </button>
    <figcaption><b>${h}</b><span>${where}</span></figcaption>
  </figure>`)}
</div>`;

export const lightbox = () => html`
<dialog id="lightbox" aria-label="Installation photo">
  <button type="button" class="lb-close" data-close aria-label="Close photo">×</button>
  <img id="lightboxImg" alt="" width="800" height="800">
  <p class="lb-cap" id="lightboxCap"></p>
</dialog>`;

/* ---------- group ---------- */
export const group = c => {
  const t = c.t;
  return html`
<div class="group-inner">
  <div>
    <p class="eyebrow eyebrow-light">${t.groupEyebrow}</p>
    <h2 id="group-h">${t.groupH}</h2>
    <p class="lead2">${t.groupP}</p>
    <div class="tier-grid">${t.tiers.map(([a, b]) => html`<div class="tier"><b>${a}</b><span>${b}</span></div>`)}</div>
  </div>
  <div class="group-card">
    <h3>${t.groupCardH}</h3><p class="muted-sm">${t.groupCardP}</p>
    <ul class="ticks">${t.groupList.map(x => html`<li>${x}</li>`)}</ul>
    <a class="btn btn-green btn-block" href="${c.wa(c.msg.group)}" target="_blank" rel="noopener" data-ev="wa_group">${icon('wa')} ${t.groupBtn}</a>
    ${c.path === 'group-letterbox-lock-replacement/' ? '' : html`<a class="btn btn-ghost-light btn-block" href="${c.L('group-letterbox-lock-replacement/')}">${t.groupHow} →</a>`}
  </div>
</div>`;
};

/* ---------- areas ---------- */
export const towns = c => html`<ul class="town-list">${c.site.towns.map(x => html`<li>${x}</li>`)}</ul>`;
export const areas = c => {
  const t = c.t;
  return html`
<div class="mrt-search">
  <label for="mrtSearch">${t.mrtLabel}</label>
  <input type="search" id="mrtSearch" placeholder="${t.mrtPh}" autocomplete="off" enterkeyhint="search">
  <p class="mrt-result" id="mrtResult" role="status" aria-live="polite"></p>
</div>
<div class="mrt-lines">${c.site.rail.map(l => html`
  <details class="mrt-line" data-line="${l.code}">
    <summary><span class="mrt-code c-${l.code.toLowerCase()}">${l.code}</span>${l.name}<span class="mrt-count">${l.stations.length} ${t.stations}</span></summary>
    <div class="mrt-stations">${l.stations.map(s => html`<span>${s}</span>`)}${(l.upcoming || []).map(s => html`<span class="soon">${s} <small>${t.soon}</small></span>`)}</div>
  </details>`)}
</div>
<h3 class="sub-h">${t.townsH}</h3>
<p class="section-intro">${t.townsP}</p>
${towns(c)}
<p class="fine">${t.areasFine(c.site.railUpdated)}</p>`;
};

/* ---------- order form ---------- */
export const order = c => {
  const t = c.t, p = c.site.pricing, b = c.site.business;
  const accLabel = c.zh ? { OPEN_WITH_KEY: '可打开，有钥匙或密码', LOST_KEY_LOCKED: '已上锁，钥匙遗失（开锁 +S$25／个）', DAMAGED_OR_JAMMED: '锁卡住或损坏（+S$25／个起）', NEW_MAILBOX: '新信箱／尚未装锁' } : null;
  const schLabel = c.zh ? { STANDARD: ['一般 — 下一趟经过我区的路线', '免费。出发前确认到达时段。'], URGENT: ['紧急安装（+S$10）', '既定路线外的特别安排，视人手与库存而定。'] } : null;
  return html`
<div class="order-layout">
  <div>
    <p class="eyebrow">${t.orderEyebrow}</p>
    <h2 id="order-h">${t.orderH}</h2>
    <p class="section-intro">${t.orderIntro}</p>
    <ul class="ticks">${t.orderTicks.map(x => html`<li>${x}</li>`)}</ul>
    <div class="sched-note"><strong>${t.schedNoteH}</strong> ${t.schedNote}</div>
    <div class="privacy-box">${icon('lock')}<p><strong>${t.privacyH}</strong> ${t.privacy} <a href="${c.L('privacy-policy/')}">${t.privacyLink}</a>.</p></div>
  </div>
  <form class="form" id="quoteForm" novalidate>
    <fieldset class="seg"><legend>${t.modeH}</legend>
      <label><input type="radio" name="mode" value="single" checked><span><b>${t.modeOne[0]}</b><small>${t.modeOne[1]}</small></span></label>
      <label><input type="radio" name="mode" value="multi"><span><b>${t.modeMulti[0]}</b><small>${t.modeMulti[1]}</small></span></label>
    </fieldset>
    <div id="singlePane" class="form-grid">
      <label class="full">${t.product}<select name="product" id="qProduct">${c.site.products.map(x => html`<option value="${x.id}">${x.id} · ${P(c, x).name} (S$${x.price})</option>`)}</select></label>
      <label>${t.colour}<select name="colour" id="qColour"></select></label>
      <label>${t.qty}<input id="qQty" name="qty" type="number" min="${p.quantity.min}" max="${p.quantity.max}" step="1" value="1" inputmode="numeric"></label>
    </div>
    <div id="multiPane" class="ql-panel" hidden>
      <div class="ql-head"><h3>${t.listH}</h3><button type="button" class="linkish" id="listClear">${t.clear}</button></div>
      <p class="ql-empty" id="listEmpty">${t.listEmpty}</p>
      <ul class="ql-lines" id="listLines"></ul>
    </div>
    <div class="form-grid"><label class="full">${t.condition}
      <select name="access" id="qAccess">${Object.entries(p.accessFees).map(([k, v]) => html`<option value="${k}">${accLabel ? accLabel[k] : v.label}</option>`)}</select></label></div>
    <fieldset class="seg"><legend>${t.whenH}</legend>
      ${Object.entries(p.scheduling).map(([k, v], i) => html`<label><input type="radio" name="schedule" value="${k}"${i === 0 ? raw(' checked') : ''}><span><b>${schLabel ? schLabel[k][0] : v.label}</b><small>${schLabel ? schLabel[k][1] : v.note}</small></span></label>`)}
    </fieldset>
    <div class="form-grid">
      <label class="full">${t.postal} <span class="hint">— ${t.postalHint}</span>
        <input id="qPostal" name="postal" inputmode="numeric" autocomplete="postal-code" maxlength="6" placeholder="${t.postalPh}" aria-describedby="err-postal">
        <span class="field-error" id="err-postal"></span></label>
      <label>${t.block}<input id="qBlock" name="block" autocomplete="off" maxlength="8" placeholder="${t.blockPh}"></label>
      <label>${t.unit}<input id="qUnit" name="unit" autocomplete="off" maxlength="12" placeholder="${t.unitPh}"></label>
      <div class="consent full" id="authGroup" hidden>
        <input type="checkbox" id="qAuth" aria-describedby="err-auth">
        <label for="qAuth">${t.auth}</label>
        <span class="field-error" id="err-auth"></span>
      </div>
    </div>
    <div class="breakdown" id="breakdown" aria-live="polite"></div>
    <p class="form-status" id="formStatus" role="status" aria-live="polite"></p>
    <button class="btn btn-green btn-block btn-lg" type="submit" data-ev="wa_order">${icon('wa')} ${t.send}</button>
    <button class="btn btn-outline btn-block" type="button" id="copyDetails">${t.copy}</button>
    <noscript><p class="noscript-note">${t.noscript} <a href="tel:${b.phoneE164}">${b.phoneDisplay}</a>.</p></noscript>
  </form>
</div>`;
};

/* ---------- faq ---------- */
export const faqItems = (c, keys) => c.zh ? ZH_FAQ : keys.map(k => c.site.faq[k]);
export const faq = (c, keys, { more = true } = {}) => html`
<div class="faq-list">${faqItems(c, keys).map(([q, a], i) => html`<details${i === 0 ? raw(' open') : ''}><summary>${q}</summary><p>${a}</p></details>`)}</div>
${more && c.path !== 'about/' ? html`<p class="mt"><a class="btn btn-outline" href="${c.L('about/')}">${c.t.moreAbout}</a></p>` : ''}`;

/* ---------- CTA + related ---------- */
export const cta = c => html`
<section class="section cta-sec" aria-labelledby="cta-h"><div class="wrap cta-box">
  <div><h2 id="cta-h">${c.t.ctaH}</h2><p>${c.t.ctaP}</p></div>
  <div class="btn-row">
    <a class="btn btn-green btn-lg" href="${c.wa(c.msg.quote)}" target="_blank" rel="noopener" data-ev="wa_cta">${icon('wa')} ${c.t.ctaWa}</a>
    <a class="btn btn-ghost-light btn-lg" href="tel:${c.site.business.phoneE164}" data-ev="call_cta">${icon('phone')} ${c.t.call} ${c.site.business.phoneDisplay}</a>
  </div>
</div></section>`;

export const related = (c, links) => html`
<section class="section section-white" aria-labelledby="rel-h"><div class="wrap">
  <h2 id="rel-h" class="h3">${c.t.relatedH}</h2>
  <div class="hub-grid">${links.map(([h, l, d]) => html`<a class="hub" href="${c.L(h)}"><b>${l}</b><span>${d}</span></a>`)}</div>
</div></section>`;

export { esc };
