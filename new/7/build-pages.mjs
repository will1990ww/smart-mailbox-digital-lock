// Renders every HTML page from src/. Imported by build.mjs (do not run directly).
import { T } from './src/lib/i18n.mjs';
import { waLink } from './src/lib/html.mjs';
import { documentHtml } from './src/lib/layout.mjs';
import { homeBody, homeSchema } from './src/pages/home.mjs';
import { PAGES, LEGAL, innerBody, innerSchema } from './src/pages/inner.mjs';
import { html } from './src/lib/html.mjs';

const MSG = {
  en: {
    quote: "Hi, I'd like a written quote for a letterbox lock. I'll send a photo of the mailbox front.",
    urgent: 'Hi, urgent: my letterbox is locked / jammed. Sending a photo and my postal sector now.',
    custom: "Hi, I'm looking for a letterbox lock that isn't on your list. Here's what I need:",
    project: "Hi, I'd like a PROJECT quote for letterbox locks. Company / estate: ___ | Units: ___ | Handover date: ___",
    group: "Hi, I'd like a GROUP / BULK quote for letterbox locks. Estate / block: ___ | Units: ___",
  },
  zh: {
    quote: '您好，我想索取信箱锁的书面报价，稍后传送信箱正面照片。',
    urgent: '您好，紧急：我的信箱锁上了／卡住了，现在传照片与邮区。',
    custom: '您好，我想找一款你们没有列出的信箱锁，我的需求是：',
    project: '您好，我想索取信箱锁项目报价。公司／屋苑：___ ｜ 单位数：___ ｜ 交屋日期：___',
    group: '您好，我想索取信箱锁团购报价。屋苑／座号：___ ｜ 单位数：___',
  },
};

/** Build the render context for one page. */
export function ctx({ path, lang = 'en', local = false, abs = false, inner = false, site, rv, version, today }) {
  const depth = path.split('/').filter(Boolean).length;
  const R = abs ? '/' : '../'.repeat(depth);
  const isHome = !inner && (path === '' || path === 'zh/');
  const L = h => {
    let [p, hash] = h.split('#');
    if (h.startsWith('#')) { if (isHome) return h; p = lang === 'zh' ? 'zh/' : ''; }
    let u = R + p;
    if (local && (p === '' || p.endsWith('/'))) u += 'index.html';
    if (u === '') u = './';
    return hash !== undefined ? `${u}#${hash}` : u;
  };
  const c = {
    site, rv, version, today, year: today.slice(0, 4), path, lang, zh: lang === 'zh', isHome, local,
    t: T[lang], msg: MSG[lang], uid: 'g',
    L, A: a => R + a, wa: text => waLink(site.business.phoneDigits, text),
  };
  c.otherLangHref = lang === 'zh' ? (R + (local ? 'index.html' : '') || './') : L('zh/');
  return c;
}

export function renderAll(opts) {
  const out = [];
  const U = opts.site.business.url;
  const pair = [['en-SG', U], ['zh-SG', U + 'zh/'], ['x-default', U]];

  // Home EN + ZH
  for (const lang of ['en', 'zh']) {
    const path = lang === 'zh' ? 'zh/' : '';
    const c = ctx({ ...opts, path, lang });
    out.push({ path, html: documentHtml(c, {
      title: lang === 'zh' ? '新加坡信箱锁｜24 小时服务，含安装 S$50 起' : 'Letterbox Lock Singapore | 24-Hour Replacement from S$50 Installed',
      description: lang === 'zh' ? '新加坡信箱锁专家，24 小时营业。数码、免电池与钥匙信箱锁，含安装 S$50 起。钥匙遗失可开锁。确认运作后才付款。'
        : "Letterbox lock specialist, open 24 hours. Digital, no-battery & keyed letterbox locks installed from S$50. Lost keys opened. Pay only after you confirm.",
      body: homeBody(c), schema: homeSchema(c), hreflang: pair,
    }) });
  }
  // Inner + legal
  for (const d of [...PAGES, ...LEGAL.map(x => ({ ...x, legal: true, eyebrow: 'Legal' }))]) {
    const c = ctx({ ...opts, path: d.path });
    out.push({ path: d.path, html: documentHtml(c, {
      title: d.title, description: d.description, body: innerBody(c, d), schema: innerSchema(c, d),
      ogType: d.legal ? 'website' : 'article',
    }) });
  }
  // 404 (root-absolute links because it is served from any URL)
  const c404 = ctx({ ...opts, path: '', abs: !opts.local, inner: true });
  out.push({ path: '404', file: '404.html', html: documentHtml(c404, {
    title: 'Page not found | Letterbox Lock Singapore', description: 'This page has moved. Find letterbox lock prices, models and contact details here.', noindex: true,
    body: html`<section class="page-hero"><div class="wrap"><p class="eyebrow">Error 404</p><h1>That page has moved</h1>
      <p class="lead">The page you were looking for is not here — but your letterbox lock is a WhatsApp away.</p>
      <div class="hero-actions"><a class="btn btn-dark btn-lg" href="${c404.L('')}">Go to the homepage</a><a class="btn btn-green btn-lg" href="${c404.wa(c404.msg.quote)}" target="_blank" rel="noopener">WhatsApp a photo</a></div></div></section>
      <section class="section"><div class="wrap"><div class="hub-grid">
      ${[['products/', 'All 9 letterbox locks'], ['letterbox-lock-price/', 'Price list'], ['lost-letterbox-key/', 'Lost letterbox key'], ['digital-letterbox-lock/', 'Digital letterbox lock'], ['hdb-letterbox-lock/', 'HDB letterbox lock'], ['compatibility-guide/', 'Will it fit?']].map(([h, l]) => html`<a class="hub" href="${c404.L(h)}"><b>${l}</b></a>`)}
      </div></div></section>`,
  }) });
  return out;
}

/** Data consumed by assets/js/app.js (classic script => works from file://). */
export function clientData(site, ZH_PRODUCTS) {
  const strings = {
    en: { showing: 'Showing {n} models.', comparing: 'Comparing {list}.', cmpDefault: 'Showing all 9 models. Tick up to three to compare side by side.',
      added: 'Added ✓', toast: 'Added to your order —', viewOrder: 'view order', qtyOf: 'Quantity of', remove: 'Remove',
      bdLocks: 'Locks + installation ({n} units)', bdDiscount: 'Volume discount ({pct}%)', bdOpening: 'Opening ({n} × S$25)', bdUrgent: 'Urgent installation',
      bdTotal: 'Estimated total', bdIndicative: 'Indicative total — project quote applies', bdNote: 'No call-out fee. Final price confirmed in writing from your photo — pay only after you confirm.',
      bdSurvey: '20+ units: we survey first and confirm a written project price.',
      errEmpty: 'Add at least one lock to your order list.', errPostal: 'Enter a 6-digit Singapore postal code, or its first 2 digits.', errAuth: 'Please confirm you are authorised to open this mailbox.', errFix: 'Please fix the highlighted field.',
      copyEmpty: 'Type your block and unit first.', copied: 'Copied — paste it into the WhatsApp chat.', blk: 'Blk', unt: 'Unit', pc: 'Singapore',
      waHello: "Hi, I'd like a written quote:", waMailbox: 'Mailbox:', waTiming: 'Timing:', waSector: 'Postal sector:', waDiscount: 'Volume discount:', waEstimate: 'Website estimate:', waSurvey: '(project quote needed)',
      waBye: "I'll send a photo of the mailbox front and my block/unit in this chat.", sent: 'WhatsApp opened with your order — just press send.',
      mrtHit: '✓ Covered — {lines}. Open 24 hours.', mrtMiss: 'Not on our list, but every Singapore postal code is covered — just send your postal sector.' },
    zh: { showing: '显示 {n} 款。', comparing: '正在比较 {list}。', cmpDefault: '显示全部 9 款。最多勾选三款并排比较。',
      added: '已加入 ✓', toast: '已加入订单 —', viewOrder: '查看订单', qtyOf: '数量：', remove: '移除',
      bdLocks: '锁 + 安装（{n} 个）', bdDiscount: '团购折扣（{pct}%）', bdOpening: '开锁（{n} × S$25）', bdUrgent: '紧急安装',
      bdTotal: '估计总额', bdIndicative: '参考总额 — 需项目报价', bdNote: '无上门费。最终价格依照片以书面确认 — 确认后才付款。', bdSurvey: '20 个以上单位：先勘察，再提供书面项目价格。',
      errEmpty: '请至少加入一把锁。', errPostal: '请输入 6 位数邮区号码，或前 2 位数。', errAuth: '请确认您有权开启此信箱。', errFix: '请修正标示的栏位。',
      copyEmpty: '请先填写座号与单位。', copied: '已复制 — 请贴到 WhatsApp 聊天中。', blk: '座', unt: '单位', pc: '新加坡',
      waHello: '您好，我想索取书面报价：', waMailbox: '信箱状况：', waTiming: '时间：', waSector: '邮区：', waDiscount: '团购折扣：', waEstimate: '网站估价：', waSurvey: '（需项目报价）',
      waBye: '我会在此聊天中传送信箱照片与座号／单位。', sent: 'WhatsApp 已打开并带入订单 — 按发送即可。',
      mrtHit: '✓ 服务范围内 — {lines}。24 小时营业。', mrtMiss: '列表中没有，但全新加坡邮区皆可服务 — 请传送邮区号码。' },
  };
  return {
    phone: site.business.phoneDigits, pricing: site.pricing, colours: site.colours,
    products: site.products.map(p => ({ id: p.id, name: p.name, zh: ZH_PRODUCTS[p.id].name, price: p.price, colours: p.colours, cats: p.cats, power: p.power })),
    strings,
  };
}
