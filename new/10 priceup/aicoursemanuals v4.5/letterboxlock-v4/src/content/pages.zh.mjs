/**
 * Chinese pages (V4.2). Each page has an English counterpart (LANG_PAIRS in pages.mjs) for hreflang and the
 * language switch. All facts, prices and promises come from the same data files as the English pages.
 * Native-speaker review is recommended before launch (docs/LAUNCH-CHECKLIST.md).
 */
import { SITE, CLAIMS, EXTRAS, BULK } from '../data/business.mjs';
import { PRODUCTS, priceRange, byId } from '../data/catalog.mjs';
import { esc, section, productGrid, promiseStrip, steps, faqList, table, extrasPanel, reviewsBlock, jobGallery, related, tiles, ctaBand, ctaGroup, btnCall, picture, trustStrip } from '../lib/html.mjs';
import { quoteForm, fitAndCompare, heroCard } from './pages.mjs';

const home = ['首页', '/zh/'];
/** @param {...string[]} c */
const crumb = (...c) => [home, ...c];
const L = 'zh';

/** @returns {import('./pages.mjs').Page[]} */
export function zhPages() {
  const R = priceRange(), E = EXTRAS;
  const lostFrom = R.low + E.lostKeyPerUnit;
  const F = {
    fit: ['怎样知道锁装得上？', `请发一张信箱门正面照片（能打开的话也拍门内侧）。我们确认开孔、锁身长度、凸轮和转向后，再告诉您适合的型号。${CLAIMS.noFitNoFee.zh}。`],
    cost: ['更换信箱锁要多少钱？', `本网站的含安装价格为 S$${R.low} 至 S$${R.high}，已包括锁和安装。如果信箱已锁住且钥匙丢失，开锁每个单位加 S$${E.lostKeyPerUnit}，一般开锁换锁 S$${lostFrom} 起。紧急上门加 S$${E.urgentPerVisit}。施工前会先确认价格。`],
    lost: ['钥匙丢了怎么办？', `我们一次上门开锁并换上新锁。开锁每个单位 S$${E.lostKeyPerUnit}，另加锁款价格。${CLAIMS.idCheck.zh}`],
    repair: ['锁卡住了，可以修而不换吗？', `很多时候可以。门板下沉或凸轮松动通常可调整，S$${E.jammedFromPerUnit} 起。如果锁本身磨损、钥匙断在里面或锁孔被涂胶，更换通常更划算。我们会根据照片告诉您哪种情况。`],
    battery: ['一定要用电池的锁吗？', '不用。9 款锁中有 7 款是纯机械锁，永远不需要电池。只有两款电子键盘锁（P4、P7）使用可更换的纽扣电池，电量低时会提醒。'],
    approval: ['需要建屋局、市镇理事会或 MCST 批准吗？', '为自己的信箱同款换锁，只要不改动信箱本身，一般不需要批准。各小区规定可能不同，如不确定请向市镇理事会或 MCST 查询。整座或公共区域的信箱工程须先获批准，我们可协助准备申请。'],
    pay: ['什么时候付款？', `${CLAIMS.payLast.zh}。可用 ${CLAIMS.payment.zh} 付款，无需订金。`],
    quote: ['报价需要提供什么？', '一张信箱正面照片、邮编、信箱数量，以及信箱现在能否打开。使用报价表格或 WhatsApp，我们会回复适合的型号、价格和最近的上门时间。'],
    warranty: ['有保修吗？', `${CLAIMS.warranty.zh}。正常使用下出现故障，我们免费维修或更换。`],
    hours: ['你们 24 小时营业吗？', `${CLAIMS.hours.zh}。任何时段的紧急上门加 S$${E.urgentPerVisit}，出发前会先与您确认。`],
  };
  const HOW = steps([
    ['发照片', '信箱正面照片 + 邮编，通过 WhatsApp 或报价表格发送。'],
    ['确认尺寸与价格', '预约前确认型号、总价和上门时间。'],
    ['上门安装', `${CLAIMS.installTime.zh}。`],
    ['确认后付款', `${CLAIMS.payLast.zh}。`],
  ]);
  /** @type {import('./pages.mjs').Page[]} */
  const P = [];

  /* ------------------------------------------------------------- homepage */
  const homeFaqs = [F.fit, F.cost, F.lost, F.repair, F.battery, F.approval, F.pay, F.quote];
  P.push({ path: '/zh/', lang: 'zh', faqs: homeFaqs, schemaProducts: PRODUCTS.map((p) => p.id), service: '信箱锁更换与安装',
    title: `新加坡信箱锁更换 | 含安装 S$${R.low} 起`,
    description: `新加坡信箱锁更换与安装：密码锁、电子锁及钥匙锁，含安装 S$${R.low} 起。发送信箱照片，先确认尺寸再报价。`,
    h1: '新加坡信箱锁更换与安装',
    body: `<section class="hero"><div class="wrap hero-grid"><div class="hero-main">
  <p class="eyebrow" lang="en">${esc(SITE.name)}</p>
  <h1>新加坡信箱锁更换与安装</h1>
  <p class="hero-lead">组屋、公寓及有地住宅信箱的密码锁、电子锁和钥匙锁。<strong>含安装 S$${R.low} 起。</strong>发照片给我们，先确认尺寸。</p>
  ${ctaGroup({ lang: L })}
  ${trustStrip(L)}
</div>
${heroCard(L)}
</div></section>
${section({ id: 'products', eyebrow: '锁款与含安装价格', h2: '选择信箱锁', intro: '每个价格都已包含锁和安装。不确定哪款合适？发照片，我们为您推荐。', body: productGrid({ filters: true, eagerFirst: true, lang: L }) + '<p class="center more-link"><a href="/zh/letterbox-lock-price/">完整价目表与附加费用</a></p>' })}
${section({ id: 'fit', eyebrow: '尺寸与比较', h2: '装得上吗？哪种适合您？', intro: '大部分组屋和公寓信箱用标准凸轮锁，但门板厚度、凸轮长度和转向各有不同。上门前我们会根据照片逐一确认。', body: fitAndCompare(L) })}
${section({ id: 'services', tone: 'soft', eyebrow: '服务', h2: '您需要什么服务？', body: tiles([
    ['更换信箱锁', '旧锁磨损，或换租客后更换', '/zh/letterbox-lock-replacement/'],
    ['钥匙丢失 / 打不开', `开锁并换新锁，S$${lostFrom} 起`, '/zh/lost-letterbox-key/'],
    ['全部锁款与价格', `9 款，S$${R.low}–S$${R.high} 含安装`, '/zh/products/'],
    ['索取报价', '填写表格，通过 WhatsApp 发送', '/zh/quote/'],
  ]) })}
${section({ id: 'how', eyebrow: '服务流程', h2: '发照片、确认、安装、付款', body: HOW })}
${section({ id: 'why', tone: 'soft', h2: '为什么选择我们', body: promiseStrip(L) })}
${section({ id: 'reviews', h2: '顾客评价', body: reviewsBlock(L) + jobGallery({ lang: L }) })}
${section({ id: 'faq', tone: 'soft', h2: '信箱锁常见问题', body: faqList(homeFaqs), narrow: true })}
${ctaBand('准备好索取报价了吗？', '发一张信箱照片，我们回复适合的锁款、价格和最近的上门时间。', L)}` });

  /* ------------------------------------------------------------- products */
  const prodFaqs = [F.fit, F.battery, F.cost, F.warranty];
  P.push({ path: '/zh/products/', lang: 'zh', crumbs: crumb(['锁款与价格', '/zh/products/']), faqs: prodFaqs, schemaProducts: PRODUCTS.map((p) => p.id),
    title: `信箱锁款与含安装价格 | 9 款 S$${R.low} 起`,
    description: `比较 9 款信箱锁：免电池密码锁、电子键盘锁和钥匙锁。含安装价格 S$${R.low}–S$${R.high}，上门前根据照片确认尺寸。`,
    h1: '信箱锁款与含安装价格',
    body: `<section class="page-head"><div class="wrap"><h1>信箱锁款与含安装价格</h1><p class="lead">9 款锁，每款一个含安装价格。可按类型筛选，或发照片让我们推荐。</p>${ctaGroup({ lang: L })}</div></section>
${section({ body: productGrid({ filters: true, headingLevel: 2, eagerFirst: true, lang: L }) })}
${section({ tone: 'soft', h2: '一览比较', body: table({ caption: '全部信箱锁比较', head: ['锁款', '含安装', '开启方式', '电池'], rows: PRODUCTS.map((p) => [`<a href="#${p.id}">${p.id} ${esc(p.zh)}</a>`, `S$${p.price}`, esc(p.zhOpens), p.battery ? '纽扣电池' : '无']) }) })}
${section({ h2: '价格包含与附加费用', body: extrasPanel(L) })}
${section({ tone: 'soft', h2: '锁款常见问题', body: faqList(prodFaqs), narrow: true })}
${section({ body: related([['价目表', '/zh/letterbox-lock-price/'], ['信箱锁更换', '/zh/letterbox-lock-replacement/'], ['索取报价', '/zh/quote/']], L) })}` });

  /* ---------------------------------------------------------------- price */
  const bulkFaq = ['有批量折扣吗？', `有：5 个单位起锁价 95 折，10 个单位起 9 折。${BULK.quoteFrom} 个或以上单位以书面报价。`];
  const priceFaqs = [F.cost, F.pay, bulkFaq];
  P.push({ path: '/zh/letterbox-lock-price/', lang: 'zh', crumbs: crumb(['价目表', '/zh/letterbox-lock-price/']), faqs: priceFaqs, service: '信箱锁更换',
    title: `信箱锁价格 | 含安装 S$${R.low}–S$${R.high}`,
    description: `新加坡信箱锁更换与安装费用：含安装 S$${R.low}–S$${R.high}，丢失钥匙开锁 +S$${E.lostKeyPerUnit}，紧急上门 +S$${E.urgentPerVisit}，另有批量折扣。`,
    h1: '信箱锁价格与安装费用',
    body: `<section class="page-head"><div class="wrap"><h1>信箱锁价格与安装费用</h1><p class="lead">每款锁一个含安装价格：<strong>S$${R.low} 至 S$${R.high}</strong>。附加费用全部列在下方，施工前会先确认总价。</p>${ctaGroup({ lang: L })}</div></section>
${section({ h2: '含安装价格', body: table({ caption: '每款信箱锁的含安装价格', head: ['锁款', '类型', '含安装价格'], rows: PRODUCTS.map((p) => [`<a href="/zh/products/#${p.id}">${p.id} ${esc(p.zh)}</a>`, p.battery ? '电子锁' : p.cat === 'key' ? '钥匙锁' : '密码锁', `S$${p.price}`]) }) })}
${section({ tone: 'soft', h2: '价格包含与附加费用', body: extrasPanel(L) })}
${section({ h2: '价格示例', body: table({ caption: '常见工作的总价示例', head: ['情况', '计算方式', '总价'], rows: [
    ['信箱能打开，改免钥匙锁', `P2 S$${byId.P2.price}`, `S$${byId.P2.price}`],
    ['钥匙丢失，换免钥匙锁', `P2 S$${byId.P2.price} + 开锁 S$${E.lostKeyPerUnit}`, `S$${byId.P2.price + E.lostKeyPerUnit}`],
    ['钥匙丢失，紧急上门', `P2 + 开锁 + 紧急 S$${E.urgentPerVisit}`, `S$${byId.P2.price + E.lostKeyPerUnit + E.urgentPerVisit}`],
    ['5 户邻居，每户 P2', `5 × S$${byId.P2.price}，95 折`, `S$${(5 * byId.P2.price * 0.95).toFixed(2).replace(/\.00$/, '')}`],
  ] }) })}
${section({ tone: 'soft', h2: '价格常见问题', body: faqList(priceFaqs), narrow: true })}
${section({ body: related([['全部锁款', '/zh/products/'], ['信箱钥匙丢失', '/zh/lost-letterbox-key/'], ['索取报价', '/zh/quote/']], L) })}` });

  /* ------------------------------------------------------------- lost key */
  const lostFaqs = [F.lost, ['可以只配一把新钥匙吗？', '没有原来的钥匙就无法复制，而且捡到旧钥匙的人仍可打开信箱。换锁（最好换成免钥匙锁）能同时解决这两个问题。'], ['需要出示什么证明？', `任何能证明您是该单位住户、屋主、租户或获授权人士的文件，例如身份证或地址相符的租约。${CLAIMS.idCheck.zh}`], F.hours];
  P.push({ path: '/zh/lost-letterbox-key/', lang: 'zh', crumbs: crumb(['信箱钥匙丢失', '/zh/lost-letterbox-key/']), faqs: lostFaqs, service: '信箱钥匙丢失开锁及换锁',
    title: `信箱钥匙丢失 | 开锁并换新锁 S$${lostFrom} 起`,
    description: `信箱钥匙丢了？我们一次上门开锁并换新锁，S$${lostFrom} 起。开锁前在现场查看证明，绝不复印或拍照。`,
    h1: '信箱钥匙丢失：开锁并换新锁',
    body: `<section class="page-head"><div class="wrap"><h1>信箱钥匙丢失：开锁并换新锁</h1><p class="lead">我们一次上门打开锁住的信箱并换上新锁。<strong>S$${lostFrom} 起</strong>：锁款价格加 S$${E.lostKeyPerUnit} 开锁费。</p>${ctaGroup({ lang: L, waText: '您好，我的信箱钥匙丢了，信箱已锁住。我会发送照片和邮编。' })}</div></section>
${section({ h2: '这次换成免钥匙锁', intro: '大部分丢钥匙的顾客会改用密码锁，以后不会再丢。', body: productGrid({ ids: ['P2', 'P3', 'P4'], headingLevel: 3, lang: L }) })}
${section({ tone: 'soft', h2: '丢钥匙开锁流程', body: `<div class="split align-start">${picture('sample-corridor-at-night', { lang: L })}${steps([['WhatsApp 发照片', '信箱门照片 + 邮编。'], ['先确认价格', '出发前确认。'], ['查看证明', CLAIMS.idCheck.zh], ['开锁并换锁', '您确认新锁正常后才付款。']])}</div>` })}
${section({ h2: '丢钥匙常见问题', body: faqList(lostFaqs), narrow: true })}
${section({ body: related([['价目表', '/zh/letterbox-lock-price/'], ['信箱锁更换', '/zh/letterbox-lock-replacement/'], ['紧急上门（英文）', '/24-hour-letterbox-locksmith/']], L) })}` });

  /* ---------------------------------------------------------- replacement */
  const whenFaq = ['信箱锁还能用，什么时候应该换？', '搬进转售组屋、租客或女佣离开、钥匙遗失，或信件被动过的时候。任何留有钥匙或知道密码的人仍可打开信箱。'];
  const replFaqs = [F.fit, whenFaq, F.approval, F.cost];
  P.push({ path: '/zh/letterbox-lock-replacement/', lang: 'zh', crumbs: crumb(['信箱锁更换', '/zh/letterbox-lock-replacement/']), faqs: replFaqs, service: '信箱锁更换',
    title: '信箱锁更换 | 组屋、公寓及有地住宅',
    description: '新加坡信箱锁更换：同款钥匙锁或免钥匙升级，根据照片确认尺寸，含安装并保修 1 年。适用于组屋、公寓及有地住宅信箱。',
    h1: '信箱锁更换',
    body: `<section class="page-head"><div class="wrap"><h1>信箱锁更换</h1><p class="lead">磨损、损坏或换租客后的信箱锁，可换成同款钥匙锁或升级为免钥匙锁。我们根据一张照片确认型号，然后安装并测试。</p>${ctaGroup({ lang: L })}</div></section>
${section({ h2: '常用替换锁款', body: productGrid({ ids: ['P2', 'P4', 'P1', 'P8'], headingLevel: 3, lang: L }) + '<p class="center more-link"><a href="/zh/products/">查看全部 9 款</a></p>' })}
${section({ tone: 'soft', h2: '搬进转售组屋？', body: `<div class="split">${picture('sample-hdb-letterbox-wall', { lang: L })}<div><p>您不知道旧钥匙有多少副本。交屋当天换锁，就能堵住这个漏洞。</p><ul class="ticks"><li>向卖家或房东收回所有信箱钥匙。</li><li>检查信箱门开关顺畅。</li><li>选用密码锁，下次只改密码，不必换锁。</li></ul></div></div>` })}
${section({ h2: '更换流程', body: HOW })}
${section({ tone: 'soft', h2: '换锁常见问题', body: faqList(replFaqs), narrow: true })}
${section({ body: related([['全部锁款', '/zh/products/'], ['信箱钥匙丢失', '/zh/lost-letterbox-key/'], ['装得上吗？（英文）', '/compatibility-guide/']], L) })}` });

  /* ---------------------------------------------------------------- quote */
  P.push({ path: '/zh/quote/', lang: 'zh', quote: true, crumbs: crumb(['索取报价', '/zh/quote/']),
    title: '索取信箱锁报价 | WhatsApp 或致电',
    description: '索取新加坡信箱锁报价。告诉我们需要什么和邮编，我们回复适合的锁款、总价和最近的上门时间。',
    h1: '索取报价',
    body: `<section class="page-head"><div class="wrap narrow"><h1>索取报价</h1><p class="lead">告诉我们您需要什么。我们会回复适合的锁款、总价和最近的上门时间。您同意之前不会预约任何上门。</p></div></section>
${section({ body: `<div class="quote-layout">${quoteForm({ lang: L })}<aside class="card pad aside"><h2 class="h-sm">附上照片更快</h2><p>发送信息后，请附上一张信箱正面照片，我们可立即确认尺寸。</p><h2 class="h-sm">其他联系方式</h2><p>${btnCall(SITE.phoneDisplay)}</p><p class="note-sm">${esc(CLAIMS.hours.zh)}。</p></aside></div>` })}` });

  return P;
}
