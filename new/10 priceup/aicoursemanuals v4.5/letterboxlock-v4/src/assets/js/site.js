// @ts-check
/**
 * Letterbox Locksmith Service V4.5: progressive enhancement only. Every page works without this file.
 * - mobile menu, product filters, quote form → WhatsApp message, optional GA4 events.
 * Prices for the estimate are read from data attributes rendered at build time (single source of truth).
 */
(function () {
  'use strict';
  /** @param {string} s @param {ParentNode} [r] @returns {HTMLElement|null} */
  const $ = (s, r = document) => /** @type {HTMLElement|null} */ (r.querySelector(s));
  /** @param {string} s @param {ParentNode} [r] @returns {HTMLElement[]} */
  const $$ = (s, r = document) => /** @type {HTMLElement[]} */ (Array.from(r.querySelectorAll(s)));
  const root = document.documentElement;
  const ZH = root.lang.startsWith('zh');
  const DATA = JSON.parse(root.dataset.quote || $('[data-quote-config]')?.textContent || '{}');

  /* ---------------------------------------------------------- analytics */
  /** @type {any} */ const w = window;
  const gaId = root.dataset.ga;
  if (gaId && /^G-[A-Z0-9]+$/.test(gaId)) {
    const s = document.createElement('script');
    s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(gaId);
    document.head.appendChild(s);
    w.dataLayer = w.dataLayer || [];
    w.gtag = function () { w.dataLayer.push(arguments); };
    w.gtag('js', new Date()); w.gtag('config', gaId);
  }
  /** @param {string} name @param {Record<string, unknown>} [params] */
  const track = (name, params) => { if (typeof w.gtag === 'function') w.gtag('event', name, params || {}); };
  document.addEventListener('click', (e) => {
    const el = /** @type {HTMLElement|null} */ (/** @type {HTMLElement} */ (e.target).closest('[data-ev]'));
    if (el && el.dataset.ev !== 'quote_submit') track(el.dataset.ev || 'click', { page_path: location.pathname });
  });

  /* --------------------------------------------------------------- menu */
  const btn = $('.menu-btn'), nav = $('#site-nav');
  if (btn && nav) {
    const set = (/** @type {boolean} */ open) => { nav.classList.toggle('open', open); btn.setAttribute('aria-expanded', String(open)); };
    btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('open')) { set(false); btn.focus(); } });
    nav.addEventListener('click', (e) => { if (/** @type {HTMLElement} */ (e.target).closest('a')) set(false); });
  }

  /* ------------------------------------------------------------ filters */
  $$('.filters').forEach((bar) => {
    const grid = /** @type {HTMLElement} */ (bar.parentElement?.querySelector('[data-products]'));
    const status = bar.parentElement?.querySelector('[data-filter-status]');
    bar.addEventListener('click', (e) => {
      const b = /** @type {HTMLButtonElement|null} */ (/** @type {HTMLElement} */ (e.target).closest('button[data-filter]'));
      if (!b || !grid) return;
      const f = b.dataset.filter;
      $$('button[data-filter]', bar).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      let n = 0;
      $$('.product', grid).forEach((card) => {
        const show = f === 'all' || (f === 'nobattery' ? card.dataset.battery === 'no' : card.dataset.cat === f);
        card.hidden = !show; if (show) n++;
      });
      if (status) status.textContent = ZH ? `显示 ${n} 款锁` : `Showing ${n} lock${n === 1 ? '' : 's'}`;
      track('filter_products', { filter: f });
    });
  });

  /* --------------------------------------------------------- quote form */
  const form = /** @type {HTMLFormElement|null} */ ($('[data-quote]'));
  if (!form) return;
  const T = ZH ? {
    name: '请输入姓名。', phone: '请输入新加坡手机号码（8 位，以 8 或 9 开头）。', service: '请选择服务。', qty: '请输入 1 到 200 之间的数量。', postal: '请输入 6 位新加坡邮编。',
    est: '估价', estNote: '最终价格于上门前确认。', quoteOnly: '20 个或以上单位需书面报价。',
    head: '您好，我想索取信箱锁报价。', fName: '姓名', fPhone: '电话', fService: '服务', fLock: '锁款', fRecommend: '请推荐', fQty: '数量', fPostal: '邮编', fOpen: '信箱', open: '能打开', locked: '已锁住/钥匙丢失', fMsg: '留言', fEst: '网站估价', tail: '我会发送信箱正面照片。',
    readyH: '您的 WhatsApp 信息已准备好', readyP: '请在 WhatsApp 中按“发送”。我们收到后才会回复。', openWa: '打开 WhatsApp', copy: '复制信息', copied: '已复制。', popup: '如果 WhatsApp 没有打开，请点击下方按钮。',
    services: { replace: '更换信箱锁', 'lost-key': '钥匙丢失', repair: '锁卡住/损坏', new: '新信箱装锁', bulk: '多个单位' },
  } : {
    name: 'Please enter your name.', phone: 'Please enter a Singapore mobile number (8 digits starting with 8 or 9).', service: 'Please choose what you need.', qty: 'Please enter a number from 1 to 200.', postal: 'Please enter a 6-digit Singapore postal code.',
    est: 'Estimate', estNote: 'Final price confirmed before we visit.', quoteOnly: '20 or more units are quoted in writing.',
    head: "Hi, I'd like a quote for a letterbox lock.", fName: 'Name', fPhone: 'Phone', fService: 'Service', fLock: 'Lock', fRecommend: 'please recommend', fQty: 'Letterboxes', fPostal: 'Postal code', fOpen: 'Letterbox', open: 'open', locked: 'LOCKED / key lost', fMsg: 'Message', fEst: 'Website estimate', tail: "I'll send a photo of the letterbox front.",
    readyH: 'Your WhatsApp message is ready', readyP: 'Press Send in WhatsApp to reach us. We only receive it once you send it.', openWa: 'Open WhatsApp', copy: 'Copy message', copied: 'Copied.', popup: 'If WhatsApp did not open, use the button below.',
    services: {},
  };
  /** @param {string} id */
  const field = (id) => /** @type {HTMLInputElement} */ (form.querySelector('#' + id));
  /** @param {string} id */
  const select = (id) => /** @type {HTMLSelectElement} */ (form.querySelector('#' + id));
  const lock = select('q-lock'), qty = field('q-qty'), service = select('q-service'), timing = select('q-timing');
  const est = $('[data-estimate]', form), result = $('[data-result]', form);

  // Preselect from ?lock=P2 or ?service=bulk
  const qs = new URLSearchParams(location.search);
  if (lock && qs.get('lock') && lock.querySelector(`option[value="${CSS.escape(qs.get('lock') || '')}"]`)) lock.value = qs.get('lock') || '';
  if (service && qs.get('service') && service.querySelector(`option[value="${CSS.escape(qs.get('service') || '')}"]`)) service.value = qs.get('service') || '';

  const opened = () => /** @type {HTMLInputElement|null} */ (form.querySelector('input[name="q-open"]:checked'))?.value || 'open';
  const sgd = (/** @type {number} */ n) => 'S$' + (Number.isInteger(n) ? n : n.toFixed(2));

  /** @returns {{total:number, lines:string[], quoteOnly:boolean}|null} */
  function estimate() {
    const prices = DATA.prices || {}, x = DATA.extras || {}, n = parseInt(qty?.value || '0', 10);
    if (!lock?.value || !prices[lock.value] || !(n >= 1 && n <= 200)) return null;
    if (n >= (DATA.quoteFrom || 20)) return { total: 0, lines: [], quoteOnly: true };
    const base = prices[lock.value] * n;
    const tier = (DATA.bulk || []).find((/** @type {{min:number}} */ t) => n >= t.min);
    const disc = tier ? Math.round(base * tier.rate * 100) / 100 : 0;
    const open = opened() === 'locked' ? x.lostKeyPerUnit * n : 0;
    const urgent = timing?.value === 'urgent' ? x.urgentPerVisit : 0;
    const lines = [`${n} × ${lock.value} ${sgd(prices[lock.value])} = ${sgd(base)}`];
    if (disc) lines.push(`${ZH ? '批量折扣' : 'Bulk discount'} −${sgd(disc)}`);
    if (open) lines.push(`${ZH ? '开锁' : 'Opening locked box'} +${sgd(open)}`);
    if (urgent) lines.push(`${ZH ? '紧急' : 'Urgent visit'} +${sgd(urgent)}`);
    return { total: base - disc + open + urgent, lines, quoteOnly: false };
  }
  function renderEstimate() {
    if (!est) return;
    const e = estimate();
    if (!e) { est.textContent = ''; return; }
    est.textContent = '';
    const p = document.createElement('p'); p.style.margin = '0';
    p.textContent = e.quoteOnly ? T.quoteOnly : `${T.est}: ${sgd(e.total)} (${e.lines.join(', ')}). ${T.estNote}`;
    est.appendChild(p);
  }
  form.addEventListener('input', renderEstimate); form.addEventListener('change', renderEstimate); renderEstimate();

  /** @param {HTMLElement} el @param {string} msg */
  function setErr(el, msg) {
    const box = document.getElementById(el.id + '-err');
    if (box) box.textContent = msg;
    if (msg) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid');
  }
  /** @returns {HTMLElement|null} first invalid field */
  function validate() {
    /** @type {[HTMLInputElement|HTMLSelectElement, () => string][]} */
    const rules = [
      [field('q-name'), () => (field('q-name').value.trim().length >= 2 ? '' : T.name)],
      [field('q-phone'), () => (/^(?:\+?65)?[89]\d{7}$/.test(field('q-phone').value.replace(/[\s-]/g, '')) ? '' : T.phone)],
      [service, () => (service.value ? '' : T.service)],
      [qty, () => { const n = Number(qty.value); return Number.isInteger(n) && n >= 1 && n <= 200 ? '' : T.qty; }],
      [field('q-postal'), () => { const v = field('q-postal').value.trim(); return /^\d{6}$/.test(v) && +v.slice(0, 2) >= 1 && +v.slice(0, 2) <= 82 ? '' : T.postal; }],
    ];
    let first = null;
    for (const [el, rule] of rules) { if (!el) continue; const m = rule(); setErr(el, m); if (m && !first) first = el; }
    return first;
  }
  // Clear an error as soon as the field becomes valid
  form.addEventListener('input', (e) => { const t = /** @type {HTMLElement} */ (e.target); if (t.getAttribute('aria-invalid') === 'true') validate(); });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const bad = validate();
    if (bad) { bad.focus(); return; }
    const e2 = estimate();
    const svc = service.options[service.selectedIndex];
    const lockText = lock?.value ? lock.options[lock.selectedIndex].text : T.fRecommend;
    const lines = [T.head, '',
      `${T.fName}: ${field('q-name').value.trim()}`,
      `${T.fPhone}: ${field('q-phone').value.trim()}`,
      `${T.fService}: ${svc ? svc.text : ''}`,
      `${T.fLock}: ${lockText}`,
      `${T.fQty}: ${qty.value}`,
      `${T.fPostal}: ${field('q-postal').value.trim()}`,
      `${T.fOpen}: ${opened() === 'locked' ? T.locked : T.open}`];
    if (timing) lines.push(`${ZH ? '时间' : 'When'}: ${timing.options[timing.selectedIndex].text}`);
    const note = field('q-msg')?.value.trim();
    if (note) lines.push(`${T.fMsg}: ${note}`);
    if (e2 && !e2.quoteOnly) lines.push(`${T.fEst}: ${sgd(e2.total)}`);
    lines.push('', T.tail);
    const text = lines.join('\n');
    const url = `https://wa.me/${DATA.whatsapp}?text=${encodeURIComponent(text)}`;
    track('generate_lead', { method: 'whatsapp_form', service: service.value, lock: lock?.value || 'recommend', value: e2 && !e2.quoteOnly ? e2.total : undefined, currency: 'SGD' });

    if (result) {
      result.hidden = false; result.textContent = '';
      const h = document.createElement('h3'); h.textContent = T.readyH;
      const p = document.createElement('p'); p.textContent = T.readyP;
      const pre = document.createElement('pre'); pre.textContent = text;
      const a = document.createElement('a'); a.className = 'btn btn-wa btn-block'; a.href = url; a.target = '_blank'; a.rel = 'noopener'; a.textContent = T.openWa;
      const c = document.createElement('button'); c.type = 'button'; c.className = 'btn btn-ghost btn-block'; c.textContent = T.copy; c.style.marginTop = '8px';
      c.addEventListener('click', () => { navigator.clipboard?.writeText(text).then(() => { c.textContent = T.copied; }, () => {}); });
      const pop = document.createElement('p'); pop.className = 'note-sm'; pop.textContent = T.popup;
      result.append(h, p, pre, a, c, pop);
      result.focus();
    }
    // Try to open WhatsApp straight away; if a popup blocker stops it, the visible button still works.
    window.open(url, '_blank', 'noopener');
  });
})();
