/**
 * All pages. Each page: path (URL), title (≤ 65 chars), description (≤ 160), h1, crumbs, optional faqs (rendered
 * visibly AND as FAQPage data), and body (HTML from components). Keep one main search intent per page.
 */
import { SITE, CLAIMS, EXTRAS, BULK } from '../data/business.mjs';
import { PRODUCTS, priceRange, SERVICES, PROPERTY, TIMING, byId, LABELS_ZH } from '../data/catalog.mjs';
import { esc, section, productGrid, promiseStrip, steps, faqList, table, extrasPanel, reviewsBlock, jobGallery, related,
  tiles, ctaBand, ctaGroup, btnWa, btnCall, picture, trustStrip } from '../lib/html.mjs';
import { guidePages } from './guides.mjs';
import { zhPages } from './pages.zh.mjs';

const R = priceRange(), E = EXTRAS;
const lostFrom = R.low + E.lostKeyPerUnit;
const home = ['Home', '/'];

/* ---------------------------------------------------------------- shared FAQs */
export const FAQ = {
  fit: ['How do I know a lock will fit my letterbox?', 'Send us one straight-on photo of the letterbox door (and the inside of the door if you can open it). We check the lock hole, body length, cam and turning direction, then confirm which model fits before we come. If the model we confirm does not fit on site, you pay nothing.'],
  cost: ['How much does it cost to replace a letterbox lock?', `Installed prices on this site run from S$${R.low} to S$${R.high}, including the lock and fitting. If the mailbox is locked and the key is lost, opening adds S$${E.lostKeyPerUnit} per unit, so a typical lost-key job starts at S$${lostFrom}. Urgent visits add S$${E.urgentPerVisit}. We confirm the price before any work starts.`],
  lost: ['I lost my letterbox key. What happens?', `We open the locked mailbox and fit a new lock in the same visit. Opening is S$${E.lostKeyPerUnit} per unit on top of the lock price. Before opening, we sight proof that you are the resident, owner, tenant or an authorised person. We never copy or photograph it.`],
  repair: ['Can a jammed letterbox lock be repaired instead of replaced?', `Often, yes. A door that has dropped or a loose cam can be adjusted, usually from S$${E.jammedFromPerUnit}. If the lock itself is worn, a key has snapped inside, or the keyhole has been glued, replacement is usually the better value. We tell you which applies from your photo.`],
  battery: ['Do I need a lock with a battery?', 'No. Seven of our nine locks are fully mechanical and never need a battery. Only the two digital keypad models (P4, P7) use a replaceable coin battery, and they warn you before it runs low.'],
  approval: ['Do I need HDB, town council or MCST approval?', 'Changing the lock on your own letterbox like-for-like generally does not need approval, as long as the letterbox itself is not altered. Rules can vary by estate, so check with your town council or MCST if unsure. Block-wide or common-area mailbox work needs approval first, and we can help prepare the request.'],
  pay: ['When do I pay?', `${CLAIMS.payLast.text}. Payment by ${CLAIMS.payment.text}. There is no deposit.`],
  quote: ['What should I send for a quote?', 'A straight-on photo of the letterbox front, your postal code, how many letterboxes, and whether the box is open or locked. Use the quote form or WhatsApp. We reply with the right model, the price and the next available visit.'],
  diy: ['Can I replace a letterbox lock myself?', 'Often yes, if the box is open and you buy a lock with the right body length, cam and turning direction. Getting the cam direction right is where most DIY attempts fail. If you prefer it done once with a warranty, we supply and fit it.'],
  cam: ['What is a letterbox cam lock?', 'Most letterbox locks are cam locks: a lock body through the door with a flat metal bar (the cam) behind it. Turning the key or code swings the cam behind the frame to hold the door shut. The cam length and turning direction must suit your box.'],
  hours: ['Are you open 24 hours?', `${CLAIMS.hours.text}. Urgent visits at any hour add S$${E.urgentPerVisit}, confirmed with you before we travel.`],
  warranty: ['Is there a warranty?', `${CLAIMS.warranty.text}. If it fails under normal use, we fix or replace it at no charge.`],
};

const crumb = (...c) => [home, ...c];
const SERVICE_TILES = tiles([
  ['Replace a lock', 'Old, worn or tenant-changed lock', '/letterbox-lock-replacement/'],
  ['Lost key / locked out', `Opened and replaced, from S$${lostFrom}`, '/lost-letterbox-key/'],
  ['Jammed or broken', 'Repair when possible, replace when not', '/repair-or-replace/'],
  ['New mailbox install', 'Supply and fit on a box with no lock', '/letterbox-lock-installation/'],
  ['Condo & MCST', 'Single units or the whole mail room', '/condo-mailbox-lock/'],
  ['Whole block / BTO group', `5% off from 5 units, 10% from 10`, '/group-letterbox-lock-replacement/'],
]);
const HOW = steps([
  ['Send a photo', 'Letterbox front + postal code, on WhatsApp or the quote form.'],
  ['We confirm fit and price', 'Model, total price and visit time, before anything is booked.'],
  ['We install', `${CLAIMS.installTime.text}.`],
  ['You check it, then pay', `${CLAIMS.payLast.text}.`],
]);

/* ------------------------------------------------------------- quote form */
/** @param {{ preselect?: string, lang?: 'en'|'zh' }} [opts] */
export function quoteForm({ preselect = '', lang = 'en' } = {}) {
  const zh = lang === 'zh';
  /** @param {string[][]} pairs @param {string} [sel] */
  const opt = (pairs, sel) => pairs.map(([v, l]) => `<option value="${v}"${v === sel ? ' selected' : ''}>${esc(zh ? LABELS_ZH[v] || l : l)}</option>`).join('');
  const T = zh ? {
    noscript: 'JavaScript 已关闭，所以只有下方<strong>留言</strong>框的内容会发送到 WhatsApp。请写上邮编和想要的锁款。',
    name: '姓名', phone: '手机号码', phoneHint: '新加坡手机号码，8 位数。', service: '需要什么服务？', choose: '请选择', lock: '锁款', recommend: '不确定，请推荐',
    qty: '信箱数量', postal: '邮编', postalHint: '6 位数。座号和单位号可在对话中补充。', property: '物业类型', open: '信箱现在能打开吗？', yes: '能打开', no: '已锁住 / 钥匙丢失',
    when: '时间', msg: '留言', optional: '（选填）', msgPh: '其他需要说明的，例如门很窄、户外信箱', submit: '继续前往 WhatsApp',
    note: `此表格会准备一条发送到 ${SITE.phoneDisplay} 的 WhatsApp 信息。<strong>您在 WhatsApp 中按“发送”后我们才会收到。</strong>想直接通话？`, call: '致电我们',
  } : {
    noscript: 'JavaScript is off, so only the <strong>Message</strong> box below will be sent to WhatsApp. Please include your postal code and the lock you want.',
    name: 'Name', phone: 'Mobile number', phoneHint: 'Singapore mobile, 8 digits.', service: 'What do you need?', choose: 'Choose one', lock: 'Lock', recommend: 'Not sure, please recommend',
    qty: 'Number of letterboxes', postal: 'Postal code', postalHint: '6 digits. Your block and unit can follow in the chat.', property: 'Property type', open: 'Is the letterbox open now?', yes: 'Yes, I can open it', no: 'No, it is locked / key lost',
    when: 'When', msg: 'Message', optional: '(optional)', msgPh: 'Anything we should know, e.g. narrow door, outdoor box', submit: 'Continue to WhatsApp',
    note: `This form prepares a WhatsApp message to ${SITE.phoneDisplay}. <strong>We receive it only when you press Send in WhatsApp.</strong> Prefer to talk?`, call: 'Call us',
  };
  return `<form class="quote-form card pad" id="quote-form" action="https://wa.me/${SITE.whatsapp}" method="get" target="_blank" novalidate data-quote${zh ? ' data-lang="zh"' : ''}>
  <noscript><p class="msg info">${T.noscript}</p></noscript>
  <div class="field-row">
    <div class="field"><label for="q-name">${T.name}</label><input id="q-name" autocomplete="name" maxlength="80" required aria-describedby="q-name-err"><p class="err" id="q-name-err"></p></div>
    <div class="field"><label for="q-phone">${T.phone}</label><input id="q-phone" type="tel" inputmode="tel" autocomplete="tel" maxlength="16" placeholder="8123 4567" required aria-describedby="q-phone-hint q-phone-err"><p class="hint" id="q-phone-hint">${T.phoneHint}</p><p class="err" id="q-phone-err"></p></div>
  </div>
  <div class="field"><label for="q-service">${T.service}</label><select id="q-service" required aria-describedby="q-service-err"><option value="">${T.choose}</option>${opt(SERVICES)}</select><p class="err" id="q-service-err"></p></div>
  <div class="field-row">
    <div class="field"><label for="q-lock">${T.lock}</label><select id="q-lock"><option value="">${T.recommend}</option>${PRODUCTS.map((p) => `<option value="${p.id}"${p.id === preselect ? ' selected' : ''}>${p.id} ${esc(zh ? p.zh : p.name)}${zh ? `（S$${p.price}）` : ` (S$${p.price})`}</option>`).join('')}</select></div>
    <div class="field"><label for="q-qty">${T.qty}</label><input id="q-qty" type="number" inputmode="numeric" min="1" max="200" value="1" required aria-describedby="q-qty-err"><p class="err" id="q-qty-err"></p></div>
  </div>
  <div class="field-row">
    <div class="field"><label for="q-postal">${T.postal}</label><input id="q-postal" inputmode="numeric" autocomplete="postal-code" maxlength="6" placeholder="520123" required aria-describedby="q-postal-hint q-postal-err"><p class="hint" id="q-postal-hint">${T.postalHint}</p><p class="err" id="q-postal-err"></p></div>
    <div class="field"><label for="q-property">${T.property}</label><select id="q-property">${opt(PROPERTY, 'hdb')}</select></div>
  </div>
  <fieldset class="field"><legend>${T.open}</legend>
    <label class="radio"><input type="radio" name="q-open" value="open" checked> ${T.yes}</label>
    <label class="radio"><input type="radio" name="q-open" value="locked"> ${T.no}</label>
  </fieldset>
  <div class="field"><label for="q-timing">${T.when}</label><select id="q-timing">${opt(TIMING, 'standard')}</select></div>
  <div class="field"><label for="q-msg">${T.msg} <span class="hint-inline">${T.optional}</span></label><textarea id="q-msg" name="text" rows="3" maxlength="600" placeholder="${T.msgPh}"></textarea></div>
  <div class="estimate" data-estimate aria-live="polite"></div>
  <button class="btn btn-wa btn-block" type="submit" data-ev="quote_submit"><span>${T.submit}</span></button>
  <p class="note-sm">${T.note} ${btnCall(T.call, ' btn-link')}</p>
  <div class="result" data-result hidden tabindex="-1"></div>
</form>`;
}

/* ------------------------------------------------------------------ pages */
/**
 * @typedef {{ path: string, lang: 'en'|'zh', title: string, description: string, h1: string, body: string,
 *   crumbs?: string[][], faqs?: string[][], alternates?: string[][], schemaProducts?: string[], service?: string,
 *   quote?: boolean, noindex?: boolean, altPath?: string }} Page
 * @returns {Page[]}
 */
/** Homepage: compatibility checklist + comparison of lock types (built from the catalogue, so prices never drift). */
export function fitAndCompare(lang = 'en') {
  const zh = lang === 'zh';
  const cats = zh ? [['key', '钥匙锁'], ['combination', '密码锁（免电池）'], ['digital', '电子键盘锁']] : [['key', 'Key lock'], ['combination', 'Combination (no battery)'], ['digital', 'Digital keypad']];
  const opens = zh
    ? { key: '钥匙（附 2 把）', combination: '自设 3 或 4 位数密码；大部分型号附密码找回钥匙', digital: '触摸密码（P4：4–14 位）' }
    : { key: 'Key (2 keys supplied)', combination: '3- or 4-digit code you set; most models include a code-recovery key', digital: 'Touch PIN (P4: 4–14 digits)' };
  const best = zh
    ? { key: '同款替换；习惯用钥匙的住户', combination: '全家共用；会淋雨的信箱（锌合金款）', digital: '走廊光线暗时快速开启；较长密码' }
    : { key: 'Like-for-like swap; residents happy with keys', combination: 'Families sharing access; rain-exposed boxes (zinc-alloy models)', digital: 'Quick entry in dim corridors; longer PIN' };
  const link = { digital: zh ? '/zh/products/#P4' : '/digital-letterbox-lock/', combination: zh ? '/zh/products/#P2' : '/no-battery-letterbox-lock/', key: zh ? '/zh/products/#P1' : '/products/' };
  const rows = cats.map(([c, label]) => {
    const list = PRODUCTS.filter((p) => p.cat === c);
    const low = Math.min(...list.map((p) => p.price));
    return [`<a href="${link[c]}">${esc(label)}</a>`, esc(opens[c]), list.some((p) => p.battery) ? (zh ? '纽扣电池' : 'Coin battery') : (zh ? '无' : 'None'), esc(best[c]), zh ? `${list.length} 款 · S$${low} 起` : `${list.length} · from S$${low}`];
  });
  const checks = zh
    ? ['<b>门板厚度与锁身长度</b>，确保锁贴合并能锁紧', '<b>凸轮长度与形状</b>（网上常写 16mm、20mm 等），确保能卡住框边', '<b>转向</b>（顺时针或逆时针），这是自己换锁最常见的错误', '<b>开孔形状与门板状况</b>，包括生锈或旧损坏']
    : ['<b>Door thickness and lock body length</b>, so the lock sits flush and tightens properly', '<b>Cam length and shape</b> (often listed as 16 mm, 20 mm, etc.), so it catches the frame', '<b>Turning direction</b> (clockwise or anti-clockwise), the most common DIY mistake', '<b>Cut-out shape and condition</b> of the door, including rust or past damage'];
  return `<div class="fit-grid"><div><h3>${zh ? '我们根据照片检查的项目' : 'What we check from your photo'}</h3><ul class="ticks">
${checks.map((c) => `<li>${c}</li>`).join('\n')}</ul>
<p>${zh ? btnWa('发照片确认尺寸', '您好，请帮我确认哪款信箱锁适合我的信箱，我会发送信箱正面照片（能打开的话也拍门内侧）。') : btnWa('Send a photo to check fit', "Hi, can you check which letterbox lock fits my mailbox? I'll send a photo of the front (and inside if it opens).")}</p>
<p class="small">${zh ? '<a href="/compatibility-guide/" hreflang="en-SG">完整兼容性指南（英文）</a>' : '<a href="/compatibility-guide/">Read the full compatibility guide</a> · <a href="/guides/letterbox-lock-cam-size/">How to measure cam size</a>'}</p></div>
<div class="fit-table">${table({ caption: zh ? '锁款类型比较（价格已含安装）' : 'Lock types compared (prices include installation)', head: zh ? ['类型', '开启方式', '电池', '适合', '款数与价格'] : ['Type', 'Opens with', 'Battery', 'Best for', 'Models and price'], rows })}</div></div>`;
}

/** Desktop hero card: the four approved promises at a glance (hidden on phones, where products come first). @param {'en'|'zh'} lang */
export function heroCard(lang) {
  const zh = lang === 'zh';
  const rows = zh
    ? [[`S$${R.low} 起`, '含锁及安装'], ['装不上不收费', '先根据照片确认尺寸'], ['最后才付款', '看到新锁正常运作后'], ['保修 1 年', '锁和安装']]
    : [[`From S$${R.low}`, 'Lock and installation included'], ['No fit, no fee', 'Fit confirmed from your photo'], ['Pay last', 'After you see it working'], ['1-year warranty', 'On the lock and installation']];
  return `<aside class="hero-card" aria-label="${zh ? '服务承诺' : 'Our promises'}"><ul>${rows.map(([a, b]) => `<li><strong>${esc(a)}</strong><span>${esc(b)}</span></li>`).join('')}</ul><p class="hero-card-foot">${zh ? '24 小时营业 · 全岛服务' : 'Open 24 hours · Islandwide'}</p></aside>`;
}

/** English page ↔ Chinese page. Used for hreflang, the language switch and the sitemap. */
export const LANG_PAIRS = {
  '/': '/zh/',
  '/products/': '/zh/products/',
  '/letterbox-lock-price/': '/zh/letterbox-lock-price/',
  '/lost-letterbox-key/': '/zh/lost-letterbox-key/',
  '/letterbox-lock-replacement/': '/zh/letterbox-lock-replacement/',
  '/quote/': '/zh/quote/',
};

export function pages() {
  /** @type {Page[]} */
  const P = [];

  P.push({ path: '/', lang: 'en',
    title: 'Letterbox Lock Replacement Singapore | Installed from S$' + R.low,
    description: `Letterbox lock replacement and installation in Singapore. Combination, digital and key locks fitted from S$${R.low}. Send a photo for a quote on WhatsApp.`,
    h1: 'Letterbox lock replacement in Singapore', faqs: [FAQ.fit, FAQ.cost, FAQ.lost, FAQ.repair, FAQ.battery, FAQ.approval, FAQ.pay, FAQ.quote],
    schemaProducts: PRODUCTS.map((p) => p.id), service: 'Letterbox lock replacement and installation',
    body: `<section class="hero"><div class="wrap hero-grid"><div class="hero-main">
  <p class="eyebrow">${esc(SITE.name)}</p>
  <h1>Letterbox lock replacement in Singapore</h1>
  <p class="hero-lead">Combination, digital and key locks for HDB, condo and landed letterboxes. <strong>Supplied and installed from S$${R.low}.</strong> Send a photo and we confirm the fit first.</p>
  ${ctaGroup()}
  ${trustStrip()}
</div>
${heroCard('en')}
</div></section>
${section({ id: 'products', eyebrow: 'Locks and installed prices', h2: 'Choose a letterbox lock', intro: 'Every price includes the lock and installation. Not sure which fits? Send a photo and we will recommend one.', body: productGrid({ filters: true, eagerFirst: true }) + `<p class="center more-link"><a href="/compatibility-guide/">How we check compatibility</a> · <a href="/letterbox-lock-price/">Full price list and extras</a></p>` })}
${section({ id: 'fit', eyebrow: 'Compatibility and comparison', h2: 'Will it fit? Which type suits you?', intro: 'Most HDB and condo letterboxes take a standard cam lock, but door thickness, cam length and turning direction vary. We check all three from your photo before we visit.', body: fitAndCompare() })}
${section({ id: 'services', tone: 'soft', eyebrow: 'Services', h2: 'What do you need?', body: SERVICE_TILES + `<p class="center more-link">Superglued keyhole, snapped key or doing it yourself? <a href="/guides/">Problems and guides</a></p>` })}
${section({ id: 'how', eyebrow: 'How it works', h2: 'Photo, confirm, install, pay', body: HOW + `<div class="center gap-top">${btnWa('Send a photo on WhatsApp')}</div>` })}
${section({ tone: 'soft', h2: 'Why customers choose us', body: promiseStrip() })}
${section({ id: 'reviews', h2: 'What customers say', body: reviewsBlock() + jobGallery({ lang: 'en' }) })}
${section({ id: 'faq', tone: 'soft', h2: 'Letterbox lock questions', body: faqList([FAQ.fit, FAQ.cost, FAQ.lost, FAQ.repair, FAQ.battery, FAQ.approval, FAQ.pay, FAQ.quote]), narrow: true })}
${ctaBand('Ready for a quote?', 'Send one photo of your letterbox. We reply with the right lock, the price and the next visit.')}` });

  P.push({ path: '/products/', lang: 'en', crumbs: crumb(['Locks & prices', '/products/']),
    title: 'Letterbox Locks & Installed Prices | 9 Models from S$' + R.low,
    description: `Compare 9 letterbox locks: battery-free combination, digital keypad and key locks. Installed prices S$${R.low}–S$${R.high}, fit checked from your photo.`,
    h1: 'Letterbox locks and installed prices', faqs: [FAQ.fit, FAQ.battery, FAQ.cost, FAQ.warranty], schemaProducts: PRODUCTS.map((p) => p.id),
    body: `<section class="page-head"><div class="wrap"><h1>Letterbox locks and installed prices</h1><p class="lead">Nine models, each priced with installation. Filter by type, or send a photo and we will recommend one.</p>${ctaGroup()}</div></section>
${section({ body: productGrid({ filters: true, headingLevel: 2, eagerFirst: true }) })}
${section({ tone: 'soft', h2: 'Compare at a glance', body: table({ caption: 'All letterbox locks compared', head: ['Lock', 'Installed', 'Opens with', 'Battery'], rows: PRODUCTS.map((p) => [`<a href="#${p.id}">${p.id} ${esc(p.name)}</a>`, `S$${p.price}`, esc(p.opens), p.battery ? 'Coin battery' : 'None']) }) })}
${section({ h2: 'Price includes and extras', body: extrasPanel() })}
${section({ tone: 'soft', h2: 'Questions about our locks', body: faqList([FAQ.fit, FAQ.battery, FAQ.cost, FAQ.warranty]), narrow: true })}
${section({ body: related([['Will it fit? Compatibility guide', '/compatibility-guide/'], ['Combination / keyless locks', '/no-battery-letterbox-lock/'], ['Digital letterbox locks', '/digital-letterbox-lock/'], ['Price list', '/letterbox-lock-price/']]) })}` });

  /** @param {Omit<Page,'lang'>} o */
  const catPage = (o) => P.push({ lang: 'en', ...o });
  catPage({ path: '/no-battery-letterbox-lock/', crumbs: crumb(['Locks & prices', '/products/'], ['Combination locks', '/no-battery-letterbox-lock/']),
    title: 'Keyless Combination Letterbox Lock | No Battery, Installed',
    description: `Keyless combination letterbox locks with no battery: 3-digit and 4-digit models for HDB, condo and outdoor mailboxes, installed from S$${R.low}.`,
    h1: 'Keyless combination letterbox locks', schemaProducts: ['P2', 'P3', 'P5', 'P6', 'P8', 'P9'],
    faqs: [['What if I forget the code?', 'P3, P5, P6, P8 and P9 come with a code-recovery key. P2 is code-only, so keep the code somewhere safe.'], ['3-digit or 4-digit?', 'A 3-digit lock has 1,000 combinations and suits most indoor letterboxes. A 4-digit lock has 10,000 combinations; choose it if your block has had mail theft or tampering.'], FAQ.battery, FAQ.fit],
    body: `<section class="page-head"><div class="wrap"><h1>Keyless combination letterbox locks</h1><p class="lead">No key to lose and no battery to replace. Set your own code, and change the code instead of the lock when someone moves out.</p>${ctaGroup()}</div></section>
${section({ body: productGrid({ ids: ['P2', 'P3', 'P5', 'P6', 'P8', 'P9'], headingLevel: 2, eagerFirst: true }) })}
${section({ tone: 'soft', h2: 'Which combination lock?', body: table({ caption: 'Choosing a combination lock', head: ['You want', 'Choose', 'Installed'], rows: [['Lowest price, code only', '<a href="#P2">P2 Battery-Free Combination</a>', 'S$' + byId.P2.price], ['A backup key if the code is forgotten', '<a href="#P3">P3 Combination + Backup Key</a>', 'S$' + byId.P3.price], ['Large, easy-grip dials', '<a href="#P5">P5 Ergonomic</a>', 'S$' + byId.P5.price], ['Outdoor or rain-exposed box', '<a href="#P6">P6 Zinc Alloy</a>', 'S$' + byId.P6.price], ['Most combinations, indoors', '<a href="#P8">P8 4-Digit High Security</a>', 'S$' + byId.P8.price], ['Most combinations, outdoors', '<a href="#P9">P9 4-Digit Zinc Alloy</a>', 'S$' + byId.P9.price]] }) })}
${section({ h2: 'Combination lock questions', body: faqList([['What if I forget the code?', 'P3, P5, P6, P8 and P9 come with a code-recovery key. P2 is code-only, so keep the code somewhere safe.'], ['3-digit or 4-digit?', 'A 3-digit lock has 1,000 combinations and suits most indoor letterboxes. A 4-digit lock has 10,000 combinations; choose it if your block has had mail theft or tampering.'], FAQ.battery, FAQ.fit]), narrow: true })}
${section({ body: related([['Digital letterbox locks', '/digital-letterbox-lock/'], ['All locks & prices', '/products/'], ['Will it fit?', '/compatibility-guide/']]) })}` });

  catPage({ path: '/digital-letterbox-lock/', crumbs: crumb(['Locks & prices', '/products/'], ['Digital locks', '/digital-letterbox-lock/']),
    title: 'Digital Letterbox Lock Singapore | Touch Keypad, Installed',
    description: `Digital letterbox locks with a touch keypad for HDB and condo mailboxes. PIN entry, low-battery warning, supplied and installed from S$${Math.min(byId.P4.price, byId.P7.price)}.`,
    h1: 'Digital letterbox locks', schemaProducts: ['P4', 'P7'],
    faqs: [['What happens when the battery runs low?', 'Both digital models warn you before the coin battery runs out, so you have time to replace it. If you would rather never think about batteries, choose a combination lock.'], ['P4 or P7?', 'P4 is the standard vertical keypad and suits most HDB and condo letterbox doors. P7 is horizontal, for narrow or short doors. Send a photo and we confirm which fits.'], ['Can a digital lock go outdoors?', 'We do not recommend keypads where rain hits the lock directly. For gate-post or exposed mailboxes, a zinc-alloy combination lock (P6 or P9) is the better choice.'], FAQ.fit],
    body: `<section class="page-head"><div class="wrap"><h1>Digital letterbox locks</h1><p class="lead">Tap a PIN to open your letterbox. Quick in a dim corridor and no keys to share. Two models, depending on the size of your door.</p>${ctaGroup()}</div></section>
${section({ body: productGrid({ ids: ['P4', 'P7'], headingLevel: 2, eagerFirst: true }) })}
${section({ tone: 'soft', h2: 'Digital or combination?', body: table({ caption: 'Digital compared with combination locks', head: ['', 'Digital keypad', 'Combination dials'], rows: [['Battery', 'Coin battery, with warning', 'None'], ['Speed', 'Fast, works in low light', 'Turn each dial'], ['Code length', 'P4: 4–14 digits', '3 or 4 digits'], ['Rain-exposed boxes', 'Not recommended', 'Zinc-alloy models suit'], ['Installed from', 'S$' + byId.P4.price, 'S$' + R.low]] }) })}
${section({ h2: 'Digital lock questions', body: faqList([['What happens when the battery runs low?', 'Both digital models warn you before the coin battery runs out, so you have time to replace it. If you would rather never think about batteries, choose a combination lock.'], ['P4 or P7?', 'P4 is the standard vertical keypad and suits most HDB and condo letterbox doors. P7 is horizontal, for narrow or short doors. Send a photo and we confirm which fits.'], ['Can a digital lock go outdoors?', 'We do not recommend keypads where rain hits the lock directly. For gate-post or exposed mailboxes, a zinc-alloy combination lock (P6 or P9) is the better choice.'], FAQ.fit]), narrow: true })}
${section({ body: related([['Combination / keyless locks', '/no-battery-letterbox-lock/'], ['All locks & prices', '/products/'], ['Will it fit?', '/compatibility-guide/']]) })}` });

  P.push({ path: '/letterbox-lock-price/', lang: 'en', crumbs: crumb(['Price list', '/letterbox-lock-price/']), service: 'Letterbox lock replacement',
    title: `Letterbox Lock Price Singapore | S$${R.low}–S$${R.high} Installed`,
    description: `Letterbox lock replacement and installation cost in Singapore: S$${R.low}–S$${R.high} installed, lost-key opening +S$${E.lostKeyPerUnit}, urgent +S$${E.urgentPerVisit}, bulk discounts.`,
    h1: 'Letterbox lock price and installation cost', faqs: [FAQ.cost, FAQ.pay, FAQ.diy, ['Do you give bulk discounts?', `Yes: 5% off lock prices from 5 units and 10% from 10 units. ${BULK.quoteFrom} or more units are priced by written quote.`]],
    body: `<section class="page-head"><div class="wrap"><h1>Letterbox lock price and installation cost</h1><p class="lead">One installed price per lock: <strong>S$${R.low} to S$${R.high}</strong>. The only extras are listed below, and we confirm your total before any work starts.</p>${ctaGroup()}</div></section>
${section({ h2: 'Installed prices', body: table({ caption: 'Installed price for each letterbox lock', head: ['Lock', 'Type', 'Installed price'], rows: PRODUCTS.map((p) => [`<a href="/products/#${p.id}">${p.id} ${esc(p.name)}</a>`, p.battery ? 'Digital' : p.cat === 'key' ? 'Key' : 'Combination', `S$${p.price}`]) }) })}
${section({ tone: 'soft', h2: 'What is included, and the extras', body: extrasPanel() })}
${section({ h2: 'Example totals', body: table({ caption: 'Example job totals', head: ['Job', 'How it adds up', 'Total'], rows: [['Keyless upgrade, box open', `P2 S$${byId.P2.price}`, `S$${byId.P2.price}`], ['Lost key, keyless lock', `P2 S$${byId.P2.price} + opening S$${E.lostKeyPerUnit}`, `S$${byId.P2.price + E.lostKeyPerUnit}`], ['Lost key, urgent', `P2 + opening + urgent S$${E.urgentPerVisit}`, `S$${byId.P2.price + E.lostKeyPerUnit + E.urgentPerVisit}`], ['5 neighbours, P2 each', `5 × S$${byId.P2.price}, 5% off`, `S$${(5 * byId.P2.price * 0.95).toFixed(2).replace(/\.00$/, '')}`]] }) })}
${section({ tone: 'soft', h2: 'Buy a lock online, or have it installed?', body: table({ caption: 'Buying a lock online compared with supply and installation', head: ['', 'Buy online, fit yourself', 'Supplied and installed'], rows: [['Price', 'Lock only; installation is up to you', `From S$${R.low}, everything included`], ['Right size', 'You choose body length, cam and direction', 'Confirmed from your photo'], ['Locked mailbox', 'Someone still has to open it', `Opened and replaced in one visit (+S$${E.lostKeyPerUnit})`], ['If it does not fit', 'Return and re-order', 'No fit, no fee'], ['Warranty', 'Part only, from the seller', '1 year, lock and installation']] }) })}
${section({ h2: 'Price questions', body: faqList([FAQ.cost, FAQ.pay, FAQ.diy, ['Do you give bulk discounts?', `Yes: 5% off lock prices from 5 units and 10% from 10 units. ${BULK.quoteFrom} or more units are priced by written quote.`]]), narrow: true })}` });

  /** @param {Omit<Page,'lang'>} o */
  const svc = (o) => P.push({ lang: 'en', ...o });
  svc({ path: '/letterbox-lock-replacement/', crumbs: crumb(['Replacement', '/letterbox-lock-replacement/']), service: 'Letterbox lock replacement',
    title: 'Replace Letterbox Lock Singapore | HDB, Condo & Landed',
    description: 'Letterbox and mailbox lock replacement in Singapore. Like-for-like or keyless upgrade, fit confirmed from your photo, installed with a 1-year warranty.',
    h1: 'Letterbox lock replacement', faqs: [FAQ.fit, ['When should I change a letterbox lock that still works?', 'When you move into a resale flat, when a tenant or helper leaves, after a key goes missing, or if mail has been tampered with. Anyone who kept a key or knows the code can still open the box.'], FAQ.approval, FAQ.cost],
    body: `<section class="page-head"><div class="wrap"><h1>Letterbox lock replacement</h1><p class="lead">Replace a worn, broken or tenant-changed letterbox lock with a like-for-like key lock or a keyless upgrade. We confirm the right model from one photo, then fit and test it.</p>${ctaGroup()}</div></section>
${section({ h2: 'Popular replacement locks', body: productGrid({ ids: ['P2', 'P4', 'P1', 'P8'], headingLevel: 3 }) + `<p class="center more-link"><a href="/products/">See all 9 locks</a></p>` })}
${section({ tone: 'soft', h2: 'When people replace their letterbox lock', body: tiles([['Moving in', 'Previous occupants may still have a key', '/hdb-letterbox-lock/'], ['Lost key', 'Opened and replaced in one visit', '/lost-letterbox-key/'], ['Stiff or jammed', 'Sometimes a repair is enough', '/repair-or-replace/'], ['Mail tampering', 'Upgrade to a 4-digit code', '/no-battery-letterbox-lock/']]) })}
${section({ h2: 'How replacement works', body: HOW })}
${section({ tone: 'soft', h2: 'Replacement questions', body: faqList([FAQ.fit, ['When should I change a letterbox lock that still works?', 'When you move into a resale flat, when a tenant or helper leaves, after a key goes missing, or if mail has been tampered with. Anyone who kept a key or knows the code can still open the box.'], FAQ.approval, FAQ.cost]), narrow: true })}
${section({ body: related([['Installation', '/letterbox-lock-installation/'], ['Repair or replace?', '/repair-or-replace/'], ['HDB letterbox locks', '/hdb-letterbox-lock/'], ['Condo mailbox locks', '/condo-mailbox-lock/']]) })}` });

  svc({ path: '/letterbox-lock-installation/', crumbs: crumb(['Installation', '/letterbox-lock-installation/']), service: 'Letterbox lock installation',
    title: 'Letterbox Lock Installation Singapore | Supply & Install',
    description: 'Letterbox and mailbox lock installation: old lock removed, new lock fitted, aligned and tested, code set with you. Supplied and installed from S$' + R.low + '.',
    h1: 'Letterbox lock installation', faqs: [['How long does installation take?', `${CLAIMS.installTime.text}. Opening a locked box or correcting a misaligned door can add a little time.`], ['Do I need to be at home?', 'Not always. If the box is open and it is a straight replacement, we can fit it and send you a video. For locked boxes, an authorised person must be present.'], FAQ.diy, FAQ.warranty],
    body: `<section class="page-head"><div class="wrap"><h1>Letterbox lock installation</h1><p class="lead">Supply and installation in one price. We remove the old lock, fit and align the new one, set your code with you or hand over the keys, and test it before we leave.</p>${ctaGroup()}</div></section>
${section({ h2: 'What installation includes', body: steps([['Fit check', 'From your photo: lock hole, body length, cam and direction.'], ['Remove', 'Old lock and cam taken out.'], ['Fit and align', 'New lock seated, cam set to lock the right way.'], ['Set up and test', 'Code set or keys handed over; opened and closed several times.']]) })}
${section({ tone: 'soft', h2: 'Price and extras', body: extrasPanel() })}
${section({ h2: 'Installation questions', body: faqList([['How long does installation take?', `${CLAIMS.installTime.text}. Opening a locked box or correcting a misaligned door can add a little time.`], ['Do I need to be at home?', 'Not always. If the box is open and it is a straight replacement, we can fit it and send you a video. For locked boxes, an authorised person must be present.'], FAQ.diy, FAQ.warranty]), narrow: true })}
${section({ body: related([['Will it fit? Compatibility guide', '/compatibility-guide/'], ['All locks & prices', '/products/'], ['Replacement', '/letterbox-lock-replacement/']]) })}` });

  svc({ path: '/repair-or-replace/', crumbs: crumb(['Repair or replace', '/repair-or-replace/']), service: 'Letterbox lock repair',
    title: 'Letterbox Lock Repair Singapore | Jammed or Broken Lock',
    description: `Jammed, stiff or broken letterbox lock? When a repair is enough (from S$${E.jammedFromPerUnit}) and when replacing is better value. Safe checks to try first.`,
    h1: 'Letterbox lock repair: jammed, stiff or broken locks', faqs: [FAQ.repair, ['Should I use oil on a stiff lock?', 'Use a dry lubricant made for locks. Cooking or general-purpose oil attracts dust and makes things worse over time.'], ['A key snapped inside the lock. What now?', 'Stop turning it. A lock that snaps a key is usually worn, so replacing it is normally better value than extracting the piece. If the box is locked, opening is charged as a lost-key job.'], ['Someone glued my keyhole. Can you help?', 'Yes. Glue in a keyhole is a replacement job. Take photos first, do not force a key in, and consider a police report if you suspect deliberate vandalism.']],
    body: `<section class="page-head"><div class="wrap"><h1>Letterbox lock repair: jammed, stiff or broken locks</h1><p class="lead">Not every stiff lock needs replacing. Here is how we decide, and we will always tell you if a repair is enough.</p>${ctaGroup()}</div></section>
${section({ h2: 'Repair or replace?', body: table({ caption: 'Letterbox lock problems and the usual fix', head: ['Problem', 'Usually', 'Why'], rows: [['Key turns but the door will not open', 'Repair', 'Loose or misaligned cam'], ['Key hard to turn', 'Repair or replace', 'Door has dropped, or the lock is worn'], ['Key snapped inside', 'Replace', 'Worn lock; extraction often fails again. <a href="/guides/broken-key-stuck-in-letterbox-lock/">Broken key guide</a>'], ['Glue or damage in the keyhole', 'Replace', 'Cannot be cleaned reliably. <a href="/guides/superglued-letterbox-lock/">Superglued lock guide</a>'], ['Lock spins without locking', 'Replace', 'Internal failure'], ['Code dials stiff', 'Repair or replace', 'Dirt, or worn dials']] }) })}
${section({ tone: 'soft', h2: 'Safe checks to try first', body: `<ol class="list"><li>Lift the letterbox door slightly while you turn the key. If it turns, the door has dropped and the cam needs adjusting.</li><li>Try the spare key. A worn key is a common cause.</li><li>Use a dry lock lubricant, not oil.</li><li>For combination locks, turn each dial fully round a few times.</li></ol><p>Still stuck? Send a photo and a short video. We will tell you whether a repair (from S$${E.jammedFromPerUnit}) or a replacement makes sense.</p>` })}
${section({ h2: 'Repair questions', body: faqList([FAQ.repair, ['Should I use oil on a stiff lock?', 'Use a dry lubricant made for locks. Cooking or general-purpose oil attracts dust and makes things worse over time.'], ['A key snapped inside the lock. What now?', 'Stop turning it. A lock that snaps a key is usually worn, so replacing it is normally better value than extracting the piece. If the box is locked, opening is charged as a lost-key job.'], ['Someone glued my keyhole. Can you help?', 'Yes. Glue in a keyhole is a replacement job. Take photos first, do not force a key in, and consider a police report if you suspect deliberate vandalism.']]), narrow: true })}
${section({ body: related([['Superglued letterbox lock', '/guides/superglued-letterbox-lock/'], ['Broken key stuck in the lock', '/guides/broken-key-stuck-in-letterbox-lock/'], ['Lost letterbox key', '/lost-letterbox-key/'], ['Replacement', '/letterbox-lock-replacement/'], ['Price list', '/letterbox-lock-price/']]) })}` });

  svc({ path: '/lost-letterbox-key/', crumbs: crumb(['Lost letterbox key', '/lost-letterbox-key/']), service: 'Lost letterbox key opening and lock replacement',
    title: 'Lost Letterbox Key Singapore | Opened & Replaced from S$' + lostFrom,
    description: `Lost your letterbox key? We open the locked mailbox and fit a new lock in one visit, from S$${lostFrom}. ID sighted on site, never copied.`,
    h1: 'Lost letterbox key replacement', faqs: [FAQ.lost, ['Can I just get a new key cut?', 'Without the original key there is nothing to copy, and whoever finds the lost key could still open the box. Replacing the lock, ideally with a keyless one, solves both problems.'], ['What proof do I need?', 'Anything showing you are the resident, owner, tenant or authorised for that unit, such as NRIC or a tenancy agreement with the matching address. We look at it on site and never copy or photograph it.'], FAQ.hours],
    body: `<section class="page-head"><div class="wrap"><h1>Lost letterbox key replacement</h1><p class="lead">We open the locked letterbox and fit a new lock in the same visit. <strong>From S$${lostFrom}</strong>: the lock price plus S$${E.lostKeyPerUnit} for opening.</p>${ctaGroup({ waText: "Hi, I've lost my letterbox key and the box is locked. I'll send a photo and my postal code." })}</div></section>
${section({ h2: 'Go keyless this time', intro: 'Most lost-key customers switch to a code lock so it cannot happen again.', body: productGrid({ ids: ['P2', 'P3', 'P4'], headingLevel: 3 }) })}
${section({ tone: 'soft', h2: 'How a lost-key job works', body: steps([['WhatsApp a photo', 'Letterbox door + postal code.'], ['Price confirmed', 'Before we travel.'], ['Proof sighted', CLAIMS.idCheck.text], ['Opened and replaced', 'You check the new lock, then pay.']]) })}
${section({ h2: 'Lost key questions', body: faqList([FAQ.lost, ['Can I just get a new key cut?', 'Without the original key there is nothing to copy, and whoever finds the lost key could still open the box. Replacing the lock, ideally with a keyless one, solves both problems.'], ['What proof do I need?', 'Anything showing you are the resident, owner, tenant or authorised for that unit, such as NRIC or a tenancy agreement with the matching address. We look at it on site and never copy or photograph it.'], FAQ.hours]), narrow: true })}
${section({ body: related([['Urgent and after-hours', '/24-hour-letterbox-locksmith/'], ['Broken key stuck in the lock', '/guides/broken-key-stuck-in-letterbox-lock/'], ['Repair or replace', '/repair-or-replace/'], ['Price list', '/letterbox-lock-price/']]) })}` });

  svc({ path: '/24-hour-letterbox-locksmith/', crumbs: crumb(['Urgent visits', '/24-hour-letterbox-locksmith/']), service: 'Urgent letterbox lock service',
    title: 'Urgent Letterbox Locksmith Singapore | Any Hour, No Night Rate',
    description: `Urgent letterbox lock help in Singapore: lost keys, jammed locks and replacements at any hour. Flat +S$${E.urgentPerVisit} urgent fee, no separate night rate.`,
    h1: 'Urgent and after-hours letterbox locksmith', faqs: [FAQ.hours, FAQ.lost, FAQ.cost],
    body: `<section class="page-head"><div class="wrap"><h1>Urgent and after-hours letterbox locksmith</h1><p class="lead">${esc(CLAIMS.hours.text)}. An urgent visit is a flat <strong>+S$${E.urgentPerVisit}</strong>, with no separate night rate. Standard visits on our route have no travel charge.</p>${ctaGroup({ waText: 'Hi, URGENT: my letterbox is locked or jammed. Sending a photo and my postal code now.' })}</div></section>
${section({ h2: 'Standard or urgent?', body: table({ caption: 'Standard and urgent visits', head: ['', 'Standard visit', 'Urgent visit'], rows: [['When', CLAIMS.leadTime.text, 'As soon as possible, any hour'], ['Travel charge', 'None', `+S$${E.urgentPerVisit} per visit`], ['How to book', 'WhatsApp, call or quote form', 'WhatsApp or call']] }) })}
${section({ tone: 'soft', h2: 'Urgent visit questions', body: faqList([FAQ.hours, FAQ.lost, FAQ.cost]), narrow: true })}` });

  /** @param {Omit<Page,'lang'>} o */
  const housing = (o) => P.push({ lang: 'en', ...o });
  housing({ path: '/hdb-letterbox-lock/', crumbs: crumb(['HDB letterbox locks', '/hdb-letterbox-lock/']), service: 'HDB letterbox lock replacement',
    title: 'HDB Letterbox Lock Replacement | Keyless & Key Locks',
    description: `HDB letterbox lock replacement in every town: like-for-like key locks or keyless upgrades, installed from S$${R.low}. Fit checked from your photo first.`,
    h1: 'HDB letterbox lock replacement', faqs: [FAQ.approval, ['Will the town council replace my letterbox lock?', 'The lock on your own letterbox is normally yours to maintain, so residents usually arrange a replacement themselves. Arrangements can vary by town council; check with yours if unsure.'], FAQ.fit, FAQ.cost],
    body: `<section class="page-head"><div class="wrap"><h1>HDB letterbox lock replacement</h1><p class="lead">Standard HDB letterboxes take most of our locks. Swap like-for-like, or go keyless so the whole family can open it without spare keys.</p>${ctaGroup()}</div></section>
${section({ h2: 'Popular for HDB letterboxes', body: productGrid({ ids: ['P2', 'P1', 'P4', 'P8'], headingLevel: 3 }) })}
${section({ tone: 'soft', h2: 'Moving into a resale flat?', body: `<div class="split">${picture('sample-hdb-letterbox-wall')}<div><p>You do not know how many copies of the old key exist. A new lock on handover day closes that gap.</p><ul class="ticks"><li>Collect every letterbox key from the seller or landlord.</li><li>Check the door opens and closes smoothly.</li><li>Choose a code lock, so next time you change the code, not the lock.</li></ul></div></div>` })}
${section({ h2: 'HDB letterbox questions', body: faqList([FAQ.approval, ['Will the town council replace my letterbox lock?', 'The lock on your own letterbox is normally yours to maintain, so residents usually arrange a replacement themselves. Arrangements can vary by town council; check with yours if unsure.'], FAQ.fit, FAQ.cost]), narrow: true })}
${section({ body: related([['BTO letterbox locks', '/bto-letterbox-lock/'], ['Lost letterbox key', '/lost-letterbox-key/'], ['Price list', '/letterbox-lock-price/']]) })}` });

  housing({ path: '/bto-letterbox-lock/', crumbs: crumb(['BTO letterbox locks', '/bto-letterbox-lock/']), service: 'BTO letterbox lock installation',
    title: 'BTO Letterbox Lock | Keyless Upgrade & Neighbour Group Buy',
    description: 'New BTO flat? Upgrade your letterbox to a keyless or digital lock. Group buys with neighbours: 5% off from 5 units, 10% off from 10.',
    h1: 'BTO letterbox locks and group buys', faqs: [['Should I change the letterbox lock on a new BTO?', 'Many owners do, mainly to go keyless so everyone at home can open it without spare keys. The lock supplied works; upgrading is your choice.'], ['How does a neighbour group buy work?', `Collect orders in your block chat, then send us the block and number of units. 5–9 units get 5% off lock prices, 10–19 get 10%, and ${BULK.quoteFrom}+ are quoted in writing. We fit them in one coordinated visit.`], FAQ.approval],
    body: `<section class="page-head"><div class="wrap"><h1>BTO letterbox locks and group buys</h1><p class="lead">Just collected your keys? Go keyless, and save by ordering with your neighbours: <strong>5% off from 5 units, 10% off from 10</strong>.</p>${ctaGroup({ waText: "Hi, I'd like a BTO group quote for letterbox locks. Block: ___  Number of units: ___" })}</div></section>
${section({ h2: 'Popular with new BTO owners', body: productGrid({ ids: ['P2', 'P4', 'P8'], headingLevel: 3 }) })}
${section({ tone: 'soft', h2: 'BTO questions', body: faqList([['Should I change the letterbox lock on a new BTO?', 'Many owners do, mainly to go keyless so everyone at home can open it without spare keys. The lock supplied works; upgrading is your choice.'], ['How does a neighbour group buy work?', `Collect orders in your block chat, then send us the block and number of units. 5–9 units get 5% off lock prices, 10–19 get 10%, and ${BULK.quoteFrom}+ are quoted in writing. We fit them in one coordinated visit.`], FAQ.approval]), narrow: true })}
${section({ body: related([['Bulk and group jobs', '/group-letterbox-lock-replacement/'], ['HDB letterbox locks', '/hdb-letterbox-lock/'], ['Combination locks', '/no-battery-letterbox-lock/']]) })}` });

  housing({ path: '/condo-mailbox-lock/', crumbs: crumb(['Condo mailbox locks', '/condo-mailbox-lock/']), service: 'Condominium letterbox lock replacement',
    title: 'Condo Letterbox Lock Replacement Singapore | Residents & MCST',
    description: 'Condo letterbox and mailbox lock replacement for residents and MCSTs. Single units or whole mail rooms, matched from a photo, one coordinated visit.',
    h1: 'Condo letterbox lock replacement', faqs: [FAQ.approval, ['Can you match every mailbox in our mail room?', 'Usually, yes. Send a photo of one representative mailbox and the number of units. We confirm a model that fits and install them in one coordinated visit.'], FAQ.fit],
    body: `<section class="page-head"><div class="wrap"><h1>Condo letterbox lock replacement</h1><p class="lead">Residents can replace their own mailbox lock. MCSTs and managing agents can upgrade the whole mail room in one coordinated visit, with one invoice.</p>${ctaGroup()}</div></section>
${section({ h2: 'Locks for condo mailboxes', body: productGrid({ ids: ['P2', 'P4', 'P8', 'P3'], headingLevel: 3 }) })}
${section({ tone: 'soft', h2: 'For MCSTs and managing agents', body: `<div class="split">${picture('sample-condo-mail-room')}<div><ul class="ticks"><li>Per-unit scope you can take to council for approval</li><li>Matching locks across the mail room</li><li>One coordinated visit and one invoice</li><li>5% off from 5 units, 10% from 10; written quote from ${BULK.quoteFrom}</li></ul>${btnWa('Ask for an MCST quote', "Hi, I'd like a quote for condo mailbox locks. Development: ___  Number of units: ___")}</div></div>` })}
${section({ h2: 'Condo questions', body: faqList([FAQ.approval, ['Can you match every mailbox in our mail room?', 'Usually, yes. Send a photo of one representative mailbox and the number of units. We confirm a model that fits and install them in one coordinated visit.'], FAQ.fit]), narrow: true })}` });

  housing({ path: '/mailbox-lock-replacement/', crumbs: crumb(['Mailbox lock replacement', '/mailbox-lock-replacement/']), service: 'Mailbox lock replacement',
    title: 'Mailbox Lock Replacement Singapore | Landed & Outdoor Boxes',
    description: 'Mailbox lock replacement for landed homes, gate-post and outdoor mailboxes. Zinc-alloy combination locks with no battery, installed with a warranty.',
    h1: 'Mailbox lock replacement for landed and outdoor mailboxes', faqs: [['Which lock suits an outdoor mailbox?', 'A mechanical zinc-alloy combination lock: P6 (3-digit) or P9 (4-digit). There is no battery to fail in the rain. We do not recommend keypads where rain hits the lock.'], ['My mailbox is imported or unusual. Can you help?', 'Often. Send photos of the front and inside of the door. If none of our nine locks fits, tell us and we will say honestly whether we can source one.'], FAQ.fit],
    body: `<section class="page-head"><div class="wrap"><h1>Mailbox lock replacement for landed and outdoor mailboxes</h1><p class="lead">Gate-post and outdoor mailboxes take rain and sun. We recommend battery-free zinc-alloy locks that cope with the weather.</p>${ctaGroup()}</div></section>
${section({ h2: 'Recommended for outdoor mailboxes', body: productGrid({ ids: ['P6', 'P9'], headingLevel: 3 }) })}
${section({ tone: 'soft', h2: 'Outdoor mailbox questions', body: faqList([['Which lock suits an outdoor mailbox?', 'A mechanical zinc-alloy combination lock: P6 (3-digit) or P9 (4-digit). There is no battery to fail in the rain. We do not recommend keypads where rain hits the lock.'], ['My mailbox is imported or unusual. Can you help?', 'Often. Send photos of the front and inside of the door. If none of our nine locks fits, tell us and we will say honestly whether we can source one.'], FAQ.fit]), narrow: true })}` });

  P.push({ path: '/group-letterbox-lock-replacement/', lang: 'en', crumbs: crumb(['Bulk & group', '/group-letterbox-lock-replacement/']), service: 'Bulk letterbox lock replacement',
    title: 'Bulk Letterbox Lock Replacement | BTO, MCST & Contractors',
    description: `Bulk letterbox lock replacement for BTO neighbours, MCSTs, contractors and developers. 5% off from 5 units, 10% from 10, written quote from ${BULK.quoteFrom}.`,
    h1: 'Bulk and group letterbox lock replacement', faqs: [['How is bulk pricing calculated?', `5% off lock prices for 5–9 units and 10% for 10–19 units. ${BULK.quoteFrom} or more units are priced by written quote. Extras such as lost-key opening are charged per unit as normal.`], ['Can you invoice the MCST, contractor or developer?', 'Yes. Bulk jobs get one invoice addressed to the organisation that ordered them.'], ['Can you work to a handover date?', 'Tell us the date and the unit list, and we will schedule installation before handover.'], FAQ.approval],
    body: `<section class="page-head"><div class="wrap"><h1>Bulk and group letterbox lock replacement</h1><p class="lead">For BTO neighbours, MCSTs, managing agents, interior designers, contractors and developers: matching locks, one coordinated visit and one invoice.</p>${ctaGroup({ waText: "Hi, I'd like a bulk quote for letterbox locks. Property: ___  Number of units: ___" })}</div></section>
${section({ h2: 'Group pricing', body: table({ caption: 'Bulk pricing tiers', head: ['Units', 'Discount on lock prices', 'How'], rows: [['1–4', 'None', 'WhatsApp, call or quote form'], ['5–9', '5%', 'One visit, one invoice'], ['10–19', '10%', 'One visit, one invoice'], [`${BULK.quoteFrom}+`, 'Written quote', 'After a quick survey']] }) })}
${section({ tone: 'soft', h2: 'Who we work with', body: tiles([['BTO neighbours', 'Group buy after key collection', '/bto-letterbox-lock/'], ['MCSTs and managing agents', 'Per-unit scope for approval', '/condo-mailbox-lock/'], ['Interior designers and contractors', 'Keyless upgrade in your handover package', '/quote/?service=bulk'], ['Developers', 'Mailbox bank fit-out', '/quote/?service=bulk']]) })}
${section({ h2: 'Bulk questions', body: faqList([['How is bulk pricing calculated?', `5% off lock prices for 5–9 units and 10% for 10–19 units. ${BULK.quoteFrom} or more units are priced by written quote. Extras such as lost-key opening are charged per unit as normal.`], ['Can you invoice the MCST, contractor or developer?', 'Yes. Bulk jobs get one invoice addressed to the organisation that ordered them.'], ['Can you work to a handover date?', 'Tell us the date and the unit list, and we will schedule installation before handover.'], FAQ.approval]), narrow: true })}` });

  P.push({ path: '/compatibility-guide/', lang: 'en', crumbs: crumb(['Will it fit?', '/compatibility-guide/']),
    title: 'Letterbox Cam Lock Replacement Guide | Will It Fit?',
    description: 'Will a new letterbox lock fit? Check body length, cam length (16mm, 20mm, 30mm) and turning direction, or send one photo and we confirm the fit.',
    h1: 'Will it fit? Letterbox cam lock compatibility guide', faqs: [FAQ.cam, FAQ.fit, ['Are 16mm and 20mm the cam length or the body length?', 'It depends on the seller. Some listings quote body length, some quote cam length. Ask which one before buying, or send us a photo and we will confirm a model that fits.'], FAQ.diy],
    body: `<section class="page-head"><div class="wrap narrow"><h1>Will it fit? Letterbox cam lock compatibility guide</h1><p class="lead">Three things decide whether a letterbox lock fits. Check them yourself, or send one photo and we will confirm it for you.</p>${ctaGroup()}</div></section>
${section({ narrow: true, body: `<div class="prose">
<h2>1. Body length and door thickness</h2><p>The lock body passes through the door and is held by a nut behind it. It must be long enough to clear the door and any frame lip, but short enough that the cam does not hit the inside of the box.</p>
<h2>2. Cam length and shape</h2><p>The cam is the flat bar that swings behind the frame to hold the door shut. Online listings often quote 16mm, 20mm or 30mm. Measure from the centre of the lock hole to just past the frame edge. Too short and the door rattles open; too long and the lock will not turn.</p>
<h2>3. Turning direction</h2><p>Some letterboxes lock clockwise, others anti-clockwise, depending on which side the frame is. The cam must be set to match. This is the most common DIY mistake. Many locks allow the cam to be set either way.</p>
<h2>What photo to send</h2><ul class="ticks"><li>The letterbox door, straight on, with the whole lock visible</li><li>If it opens: the inside of the door, showing the back of the lock and the cam</li><li>Your postal code</li></ul>
<p>${esc(CLAIMS.noFitNoFee.text)}.</p></div>` })}
${section({ tone: 'soft', h2: 'Compatibility questions', body: faqList([FAQ.cam, FAQ.fit, ['Are 16mm and 20mm the cam length or the body length?', 'It depends on the seller. Some listings quote body length, some quote cam length. Ask which one before buying, or send us a photo and we will confirm a model that fits.'], FAQ.diy]), narrow: true })}
${section({ body: related([['Cam size: 16mm or 20mm?', '/guides/letterbox-lock-cam-size/'], ['Clockwise or anti-clockwise?', '/guides/clockwise-or-anticlockwise-letterbox-lock/'], ['How to change a letterbox lock', '/guides/how-to-change-letterbox-lock/'], ['All locks & prices', '/products/'], ['Installation', '/letterbox-lock-installation/']]) })}` });

  P.push({ path: '/quote/', lang: 'en', quote: true, crumbs: crumb(['Request a quote', '/quote/']),
    title: 'Request a Letterbox Lock Quote | WhatsApp or Call',
    description: 'Request a letterbox lock quote in Singapore. Tell us what you need and your postal code; we reply with the right lock, the price and the next visit.',
    h1: 'Request a quote',
    body: `<section class="page-head"><div class="wrap narrow"><h1>Request a quote</h1><p class="lead">Tell us what you need. We reply with the right lock, the total price and the next available visit. Nothing is booked until you agree.</p></div></section>
${section({ body: `<div class="quote-layout">${quoteForm({ lang: 'en' })}<aside class="card pad aside"><h2 class="h-sm">Faster with a photo</h2><p>After you send the message, attach a straight-on photo of the letterbox front. It lets us confirm the fit straight away.</p><h2 class="h-sm">Other ways to reach us</h2><p>${btnCall(SITE.phoneDisplay)}</p><p class="note-sm">${esc(CLAIMS.hours.text)}.</p></aside></div>` })}` });

  P.push({ path: '/about/', lang: 'en', crumbs: crumb(['About us', '/about/']),
    title: 'About Letterbox Locksmith Service | UEN 53231990A',
    description: 'Letterbox Locksmith Service (UEN 53231990A) supplies and installs letterbox and mailbox locks only. How we work, how we price, and our reviews.',
    h1: 'About Letterbox Locksmith Service',
    body: `<section class="page-head"><div class="wrap narrow"><h1>About Letterbox Locksmith Service</h1><p class="lead">${esc(CLAIMS.specialist.text)}. ${esc(CLAIMS.since.text)}.</p></div></section>
${section({ narrow: true, body: `<div class="split">${picture('sample-hdb-letterbox-wall')}<div><h2 class="h-sm">How we work</h2><ul class="ticks"><li>Fit confirmed from your photo before we travel</li><li>Visits planned by area route</li><li>${esc(CLAIMS.idCheck.text)}</li><li>${esc(CLAIMS.payLast.text)}</li><li>${esc(CLAIMS.warranty.text)}</li></ul></div></div>` })}
${section({ narrow: true, h2: 'Business details', body: `<dl class="biz">
<div><dt>Registered name</dt><dd>${esc(SITE.legalName)}</dd></div>
<div><dt>UEN</dt><dd>${esc(SITE.uen)}</dd></div>
<div><dt>Phone and WhatsApp</dt><dd><a href="tel:${SITE.phone}">${SITE.phoneDisplay}</a></dd></div>
<div><dt>Hours</dt><dd>${esc(CLAIMS.hours.text)}</dd></div>
<div><dt>Service area</dt><dd>${esc(CLAIMS.area.text)}</dd></div>
<div><dt>Payment</dt><dd>${esc(CLAIMS.payment.text)}</dd></div>
</dl>` })}
${section({ tone: 'soft', h2: 'What customers say', body: reviewsBlock() })}
${ctaBand('Talk to us', 'WhatsApp a photo, call, or send a quote request.')}` });

  /** @param {Omit<Page,'lang'|'body'> & { lead: string, html: string }} o */
  const legal = (o) => P.push({ lang: 'en', crumbs: crumb([o.h1, o.path]), ...o,
    body: `<section class="page-head"><div class="wrap narrow"><h1>${esc(o.h1)}</h1><p class="lead">${o.lead}</p></div></section>${section({ narrow: true, body: `<div class="prose">${o.html}</div>` })}` });
  legal({ path: '/warranty/', title: 'Warranty | ' + SITE.name, description: 'Warranty on letterbox locks we supply and install: what is covered, what is not, and how to claim.', h1: 'Warranty', lead: esc(CLAIMS.warranty.text) + '.',
    html: `<p>Given by ${esc(SITE.legalName)} (UEN ${esc(SITE.uen)}).</p><h2>What is covered</h2><p>Failure of a lock we supplied and installed, under normal use, within ${CLAIMS.warranty.months} months of installation, including our workmanship.</p><h2>What we do</h2><p>We return and fix or replace it at no charge.</p><h2>Not covered</h2><ul><li>Damage from vandalism, force, accidents or misuse</li><li>Coin batteries in digital locks</li><li>Forgotten codes on code-only models</li><li>Locks we did not supply</li></ul><h2>How to claim</h2><p>WhatsApp or call us with the date of installation and a photo of the lock.</p>` });
  legal({ path: '/terms/', title: 'Terms of Service | ' + SITE.name, description: 'Terms for letterbox lock supply and installation: quotes, payment, no fit no fee, authorised access and common property.', h1: 'Terms of service', lead: 'Plain-English terms for every job.',
    html: `<p>These terms apply to work by ${esc(SITE.legalName)} (UEN ${esc(SITE.uen)}).</p><h2>Quotes and prices</h2><p>Prices on this website include the lock and installation. We confirm your total before any work starts. If we find something different on site (for example a jammed rather than an open box), we tell you the price before doing extra work.</p><h2>Payment</h2><p>${esc(CLAIMS.payLast.text)}. We accept ${esc(CLAIMS.payment.text)}. No deposit is taken.</p><h2>No fit, no fee</h2><p>${esc(CLAIMS.noFitNoFee.text)}.</p><h2>Authorised access</h2><p>${esc(CLAIMS.idCheck.text)} We may decline any job where authority is unclear.</p><h2>Common property</h2><p>Block-wide or common-area mailbox work needs approval from the MCST, managing agent or town council before we schedule it.</p><h2>Warranty</h2><p>See our <a href="/warranty/">warranty</a>.</p>` });
  legal({ path: '/cancellation/', title: 'Cancellation & Rescheduling | ' + SITE.name, description: 'How to cancel or reschedule a letterbox lock visit. No deposit is taken, so there is nothing to refund.', h1: 'Cancellation and rescheduling', lead: 'No deposit, so there is nothing to refund.',
    html: `<p>To cancel or change a visit, WhatsApp or call ${SITE.phoneDisplay}, ideally before we set off, so we can offer the time to someone else.</p>` });
  legal({ path: '/privacy-policy/', title: 'Privacy Policy | ' + SITE.name, description: 'How Letterbox Locksmith Service handles personal data under Singapore’s PDPA: enquiries, WhatsApp messages, photos and analytics.', h1: 'Privacy policy', lead: 'We collect only what we need to quote and do the job.',
    html: `<p>This policy is issued by ${esc(SITE.legalName)} (UEN ${esc(SITE.uen)}), which is responsible for the personal data described below.</p><h2>What we collect</h2><ul><li>Your name, phone number and messages when you contact us by WhatsApp or phone</li><li>Photos of your letterbox</li><li>Your address, which you give us in the chat</li></ul><h2>The quote form</h2><p>The quote form on this website does not store or send your details anywhere. It prepares a WhatsApp message on your own device. Nothing reaches us until you press Send in WhatsApp. WhatsApp is operated by Meta; its own privacy policy applies to messages.</p><h2>ID</h2><p>${esc(CLAIMS.idCheck.text)}</p><h2>Analytics</h2><p>If enabled, Google Analytics records anonymous page views and button clicks to help us improve the website. It does not receive your form details.</p><h2>Use and retention</h2><p>We use your details only to quote, schedule, do the job and honour the warranty, and keep them only as long as needed for those purposes and our records. We do not sell or share them for marketing.</p><h2>Your rights</h2><p>To access, correct or delete your data, or withdraw consent, WhatsApp or call ${SITE.phoneDisplay}.</p>` });

  P.push(...guidePages(), ...zhPages());

  // Language pairs → hreflang alternates and the language-switch target (altPath).
  const zhToEn = Object.fromEntries(Object.entries(LANG_PAIRS).map(([en, zh]) => [zh, en]));
  for (const p of P) {
    const en = p.lang === 'en' ? p.path : zhToEn[p.path];
    if (!en || !LANG_PAIRS[en]) continue;
    p.alternates = [['en-SG', en], ['zh-SG', LANG_PAIRS[en]], ['x-default', en]];
    p.altPath = p.lang === 'en' ? LANG_PAIRS[en] : en;
  }
  return P;
}

/** Old or retired URLs → new URL. build.mjs turns these into permanent (301) redirects in dist/_redirects. */
export const REDIRECTS = {
  '/order/': '/quote/',
  '/interior-designers-developers/': '/group-letterbox-lock-replacement/',
  '/deploy/': '/',
  // Live-site guide URL. Its content (digital vs combination comparison) now lives on the digital lock page.
  '/guides/digital-vs-combination-letterbox-lock/': '/digital-letterbox-lock/',
};
