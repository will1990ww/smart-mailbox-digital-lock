import { SITE, PRICING, PRODUCTS, priceRange } from '../data/site.mjs';

const R = priceRange(), P = PRICING, lowLost = R.low + P.lostKeyPerUnit;
const CTA = {
  quote: { label: '发照片，免费报价', wa: 'quote', style: 'wa', icon: 'wa', ev: 'wa_hero' },
  order: { label: '在线下单', href: '/zh/order/', style: 'light', ev: 'order_hero' },
  orderDark: { label: '在线下单', href: '/zh/order/', style: 'outline', ev: 'order_page' },
  urgent: { label: '立即 WhatsApp 发照片', wa: 'urgent', style: 'wa', icon: 'wa', ev: 'wa_urgent' },
  call: { label: `致电 ${SITE.phoneShort}`, href: `tel:${SITE.phone}`, style: 'light', icon: 'phone', ev: 'call_hero' },
  group: { label: '索取团购报价', wa: 'group', style: 'wa', icon: 'wa', ev: 'wa_group' },
};
const band = (h = '随时为您服务，日夜都可以。') => ({ type: 'band', h, p: '发一张信箱正面照片，我们回复合适的锁款和书面价格。', ctas: [CTA.quote, CTA.order] });

export const FAQ_ZH = {
  cost: ['在新加坡安装信箱锁要多少钱？', `标准组屋或公寓信箱的供应加安装 S$${R.low} 起。如果信箱已锁住且钥匙丢失，开锁每个单位加 S$${P.lostKeyPerUnit}，因此一般开锁加换锁 S$${lowLost} 起。电子触摸屏款 S$60 起，最高 S$${R.high}。紧急安装加 S$${P.urgentPerVisit}。我们看过您的照片后，以书面确认最终价格。`],
  digitalVs: ['电子信箱锁还是密码锁，该选哪种？', '电子触摸屏锁在光线较暗的走廊更方便，也可设较长密码，但需要纽扣电池。机械密码锁永远不需要电池，装好就不用管，也更适合会淋雨的信箱。我们 9 款锁中有 7 款免电池。'],
  open24: ['你们真的 24 小时营业吗？', `是的。WhatsApp 和电话全天候回复，全年无休，包括公共假期。任何时段的紧急安装只加收 S$${P.urgentPerVisit}，出发前以书面说明，没有夜间加价，也没有紧急加倍收费。`],
  lost: ['我丢了信箱钥匙，你们能帮忙吗？', `可以。我们会打开锁住的信箱，并在同一次上门更换新锁。开锁每个单位 S$${P.lostKeyPerUnit} 起。开锁前，我们会在现场核实您是住户、屋主、租户或获授权人士。证件只查看，绝不复印。`],
  pay: ['什么时候付款？', '工作完成并经您确认后才付款。我们装好锁，发一段锁正常运作的短视频给您，您满意后才付款，可用 PayNow、现金或银行转账。无需订金，也不收集信用卡资料。'],
  warranty: ['有保修吗？', '有。我们供应并安装的每一把锁都享有 1 年保修，涵盖锁本身和安装。一年内在正常使用下出现故障，我们会免费上门维修或更换，不收上门费。请保留本次服务的 WhatsApp 对话作为凭证。'],
  when: ['信箱锁还能用，什么时候应该换？', `搬进转售组屋、租客或家庭女佣离开、钥匙遗失，或信件曾被动过的时候。选择免电池密码锁（S$${R.low} 起），下次只需改密码，不必再换锁。`],
  approval: ['更换信箱锁需要建屋局、市镇理事会或 MCST 批准吗？', '一般来说，为自己单位的信箱同款替换锁具，只要不改动信箱本身，通常不需要批准。各小区规定可能不同，如有疑问请向市镇理事会或 MCST 查询。整座或公共区域的信箱组须先获批准，我们会协助准备申请。'],
  match: ['能配对我信箱现有的锁吗？', '大多数情况可以。请发一张信箱正面照片，我们会辨认开孔、凸轮类型和转向，再以书面确认适用型号。如果确认的型号在现场装不上，您无需付任何费用。'],
  callout: ['收上门费吗？', `不收上门费，也不收出勤费。每日路线上的标准上门不收交通费。唯一附加费是紧急安装 S$${P.urgentPerVisit}，出发前写在书面报价中。`],
  diy: ['我可以自己换信箱锁吗？', `通常可以，前提是信箱开着、锁身长度和凸轮合适，并把凸轮调到正确转向。最后这一步最容易出错。如希望一次装好并有保障，我们 S$${R.low} 起供应及安装，保修 1 年，装不上不收费。`],
  reviews: ['在哪里可以看到你们的评价？', `Google（${SITE.ratings.google.count} 条评价，${SITE.ratings.google.value.toFixed(1)} 分）及 Carousell 卖家主页（${SITE.ratings.carousell.count} 条评价，${SITE.ratings.carousell.value} 分，${SITE.sinceYear} 年起）。两者在本页均有链接。`],
  battery: ['有不需要电池的信箱锁吗？', '有，大部分都是。密码锁 P2、P3、P5、P6、P8、P9 及钥匙锁 P1 完全不需要电池。只有电子触摸屏款 P4 和 P7 使用可更换的纽扣电池，电量低时会提醒。'],
};
const ALL = ['cost', 'digitalVs', 'open24', 'lost', 'pay', 'warranty', 'when', 'approval', 'match', 'callout', 'diy', 'reviews'].map(k => FAQ_ZH[k]);
const crumbs = (...c) => [['首页', '/zh/'], ...c];
const page = (o) => ({ lang: 'zh', heroTheme: null, ...o });

export function pagesZh() {
  const pages = [];
  pages.push(page({ path: '/zh/', alt: '/', key: 'home', heroTheme: 'light', preload: '/assets/img/hero/lobby', itemList: true,
    title: `新加坡信箱锁 | 24 小时换锁服务，含安装 S$${R.low} 起`, desc: `信箱钥匙丢了，或想换免钥匙锁？电子锁、免电池密码锁及钥匙锁，全岛上门安装 S$${R.low} 起。24 小时营业，看到锁正常运作才付款，保修 1 年。`,
    h1: '信箱锁，装好再付款', faqs: ALL,
    blocks: [
      { type: 'panel', img: 'lobby', theme: 'light', h: '信箱锁，装好再付款', kicker: '新加坡 · 24 小时营业', sub: '发一张照片，我们装好合适的锁并发视频给您。<b>看到锁正常运作，您才付款。</b>',
        stats: [[`S$${R.low}`, '起，含安装'], ['24 小时', '每天'], ['1 年', '保修'], [`${SITE.ratings.google.value.toFixed(1)}★`, `${SITE.ratings.google.count} 条 Google 评价`]], ctas: [CTA.quote, CTA.order], assure: true },
      { type: 'panel', img: 'night', theme: 'dark', h: '钥匙丢了？打不开？', kicker: '日夜都可以', sub: `一次上门开锁并换新锁，全包 S$${lowLost} 起。紧急统一 +S$${P.urgentPerVisit}，没有夜间加价。`, ctas: [CTA.urgent, { label: '了解开锁流程', href: '/zh/lost-letterbox-key/', style: 'light' }] },
      { type: 'panel', img: 'digital', theme: 'dark', h: '电子信箱锁', kicker: '触摸密码', sub: '走廊光线暗也能快速开启。4–14 位密码，低电量提醒。', stats: [['S$60', '含安装'], ['4–14', '位密码'], ['2', '款']],
        ctas: [{ label: '订购电子锁', href: '/zh/order/?model=P4', style: 'light' }, { label: '了解更多', href: '/zh/digital-letterbox-lock/', style: 'dark' }] },
      { type: 'panel', img: 'combination', theme: 'light', h: '无钥匙，免电池。', kicker: '密码锁', sub: '自设密码。下次有人搬走，只改密码，不必换锁。', stats: [[`S$${R.low}`, '含安装'], ['7/9', '款免电池'], ['10,000', '种组合（4 位）']],
        ctas: [{ label: '订购免钥匙锁', href: '/zh/order/?model=P2', style: 'primary' }, { label: '了解更多', href: '/zh/no-battery-letterbox-lock/', style: 'light' }] },
      { type: 'panel', img: 'mailroom', theme: 'dark', h: '整座楼一起换', kicker: 'BTO · MCST · 发展商', sub: '满 5 把 95 折，满 10 把 9 折。一次上门，一张发票。', ctas: [CTA.group, { label: '团购详情（英文）', href: '/group-letterbox-lock-replacement/', style: 'light' }] },
      { type: 'promise' },
      { type: 'steps', id: 'how', eyebrow: '服务流程', h: '五个步骤，最后才付款。', p: '在您看到锁装好并正常运作、确认满意之前，不收任何费用。',
        items: [['发照片', '信箱正面照 + 邮区号码。'], ['书面报价', '确认型号、总价和上门时段。'], ['安装 + 视频', '15–30 分钟装好、对位、测试。'], ['您确认', '不满意？我们先修好。'], ['您付款', 'PayNow、现金或转账，绝不加价。']] },
      { type: 'products', id: 'products', tone: 'soft', eyebrow: '锁款与价格', h: '每个价格都已含安装', p: '9 款中有 7 款免电池。', filters: true, ask: true },
      { type: 'reviews', id: 'reviews', eyebrow: '用事实说话', h: `自 ${SITE.sinceYear} 年起深受新加坡居民信赖` },
      { type: 'gallery', tone: 'soft', eyebrow: '真实案例', h: '全岛服务', p: '已完成的安装，标注服务类型和小区。' },
      { type: 'extras', eyebrow: '价格透明', h: '费用说明' },
      { type: 'faq', id: 'faq', tone: 'soft', eyebrow: '常见问题', h: '信箱锁常见问题解答' },
      { type: 'areas', id: 'areas', eyebrow: '全岛服务，24 小时', h: '每个地铁站、每个邮编都覆盖' },
      band(),
    ] }));

  pages.push(page({ path: '/zh/order/', alt: '/order/', key: 'order', htmlClass: 'is-order', noFooter: true, noMbar: true,
    title: '在线订购信箱锁 | 装好确认后才付款', desc: `选择锁款、颜色和时间，即时查看估价并通过 WhatsApp 发送。含安装 S$${R.low} 起，装好确认后才付款。`,
    h1: '订购您的锁', crumbs: crumbs(['下单', '/zh/order/']), blocks: [{ type: 'configurator' }] }));

  pages.push(page({ path: '/zh/products/', alt: '/products/', key: 'products', itemList: true, service: '信箱锁供应及安装',
    title: `全部 9 款信箱锁 | 含安装 S$${R.low} 起`, desc: `比较全部 9 款信箱锁：电子触摸屏、免电池密码锁及钥匙锁。每个价格都含安装，S$${R.low}–S$${R.high}，保修 1 年。`,
    h1: '全部信箱锁与价格', crumbs: crumbs(['锁款与价格', '/zh/products/']), faqs: [FAQ_ZH.cost, FAQ_ZH.digitalVs, FAQ_ZH.battery, FAQ_ZH.match, FAQ_ZH.warranty],
    blocks: [{ type: 'phead', lead: `9 款锁，每款一个价格，已含安装：S$${R.low} 至 S$${R.high}。不确定哪款合适？发照片，我们以书面确认。`, ctas: [CTA.quote, CTA.orderDark] }, { type: 'promise' },
      { type: 'products', filter: 'all', ask: true }, { type: 'compare', tone: 'soft', eyebrow: '并排比较', h: '9 款锁比较' }, { type: 'extras', h: '价格包含什么' }, { type: 'faq', tone: 'soft', h: '锁款常见问题' },
      { type: 'related', links: [['电子信箱锁', '/zh/digital-letterbox-lock/'], ['免电池密码锁', '/zh/no-battery-letterbox-lock/'], ['价目表', '/zh/letterbox-lock-price/'], ['在线下单', '/zh/order/']] }] }));

  pages.push(page({ path: '/zh/digital-letterbox-lock/', alt: '/digital-letterbox-lock/', key: 'digital', heroTheme: 'dark', preload: '/assets/img/hero/digital', service: '电子信箱锁安装', products: PRODUCTS.filter(p => p.cat === 'digital'),
    title: '电子信箱锁 新加坡 | 触摸密码，含安装 S$60 起', desc: '组屋及公寓信箱电子密码锁，触摸键盘，4–14 位密码，低电量提醒。含安装 S$60 起，保修 1 年，24 小时营业。',
    h1: '电子信箱锁', crumbs: crumbs(['锁款与价格', '/zh/products/'], ['电子信箱锁', '/zh/digital-letterbox-lock/']), faqs: [FAQ_ZH.digitalVs, FAQ_ZH.battery, ['电池快没电时会怎样？', '两款电子锁都会在电池耗尽前提早提醒，让您有时间更换纽扣电池。如果不想管电池，请选 7 款免电池锁之一。'], FAQ_ZH.cost],
    blocks: [{ type: 'panel', img: 'digital', theme: 'dark', short: true, h: '电子信箱锁', kicker: '信箱电子密码锁 · 触摸键盘', sub: '输入密码即可开启。含安装 S$60 起。', stats: [['S$60', '起，含安装'], ['4–14', '位密码'], ['1 年', '保修']], ctas: [{ label: '订购电子锁', href: '/zh/order/?model=P4', style: 'light' }, CTA.quote] },
      { type: 'promise' }, { type: 'products', filter: 'digital', eyebrow: '2 款', h: '选择电子锁' },
      { type: 'split', tone: 'soft', h: 'P4 还是 P7？', img: 'digital', alt: '信箱门上的电子键盘锁', html: '<p>区别在于形状，不在功能。<b>P4</b> 是标准直立触摸键盘，适合大部分组屋及公寓信箱门。<b>P7</b> 是横向款，适合装不下直立键盘的窄门或矮门。</p><p>发照片给我们，我们告诉您适合哪一款。两款都装得下时选 P4，更常见，零件也更容易找。</p>' },
      { type: 'prose', h: '电子锁不适合的情况', html: '<p>我们卖也装电子锁，但不会假装电池没有影响。9 款中有 7 款是纯机械锁，对很多住户来说更适合长期使用。完全露天、直接淋雨的信箱，请选锌合金机械款（P6 或 P9）。</p>' },
      { type: 'faq', tone: 'soft', h: '电子信箱锁常见问题' }, { type: 'related', links: [['免电池密码锁', '/zh/no-battery-letterbox-lock/'], ['全部锁款', '/zh/products/'], ['价目表', '/zh/letterbox-lock-price/']] }, band('换上触摸键盘，本周就装好。')] }));

  pages.push(page({ path: '/zh/no-battery-letterbox-lock/', alt: '/no-battery-letterbox-lock/', key: 'nobattery', heroTheme: 'light', preload: '/assets/img/hero/combination', service: '免钥匙密码信箱锁安装', products: PRODUCTS.filter(p => p.cat === 'combination'),
    title: `免电池信箱密码锁 新加坡 | 免钥匙，S$${R.low} 起`, desc: `免电池、免钥匙的信箱密码锁：3 位及 4 位密码，适合组屋、公寓及户外信箱。含安装 S$${R.low} 起，保修 1 年。`,
    h1: '免电池信箱密码锁', crumbs: crumbs(['锁款与价格', '/zh/products/'], ['免电池密码锁', '/zh/no-battery-letterbox-lock/']), faqs: [FAQ_ZH.battery, ['忘记密码怎么办？', 'P3、P5、P6、P8、P9 附密码找回钥匙。P2 只有密码，请把密码记在安全的地方。'], ['3 位数还是 4 位数？', '3 位数有 1,000 种组合，适合大部分室内信箱。4 位数有 10,000 种组合，适合曾发生信件被偷的楼栋。'], FAQ_ZH.when],
    blocks: [{ type: 'panel', img: 'combination', theme: 'light', short: true, h: '无钥匙，免电池。', kicker: '免钥匙信箱密码锁', sub: '自设密码，不用充电，不怕丢钥匙。', stats: [[`S$${R.low}`, '起，含安装'], ['6', '款密码锁'], ['10,000', '种组合（4 位）']], ctas: [{ label: '订购免钥匙锁', href: '/zh/order/?model=P2', style: 'primary' }, CTA.quote] },
      { type: 'promise' }, { type: 'products', filter: 'combination', eyebrow: '6 款', h: '选择密码锁' }, { type: 'faq', tone: 'soft', h: '密码锁常见问题' },
      { type: 'related', links: [['电子信箱锁', '/zh/digital-letterbox-lock/'], ['全部锁款', '/zh/products/'], ['在线下单', '/zh/order/']] }, band('装好就不用管。')] }));

  pages.push(page({ path: '/zh/letterbox-lock-price/', alt: '/letterbox-lock-price/', key: 'price', service: '信箱锁更换',
    title: `信箱锁更换价格 新加坡 | 含安装 S$${R.low}–S$${R.high}`, desc: `在新加坡换信箱锁要多少钱？含安装 S$${R.low}–S$${R.high}，丢失钥匙开锁 +S$${P.lostKeyPerUnit}，紧急 +S$${P.urgentPerVisit}，不收上门费。完整价目表。`,
    h1: '信箱锁更换价格', crumbs: crumbs(['价目表', '/zh/letterbox-lock-price/']), faqs: [FAQ_ZH.cost, FAQ_ZH.callout, FAQ_ZH.pay, ['有批量折扣吗？', `有：满 5 把锁价 95 折，满 10 把 9 折。${P.quoteFrom} 把以上实地查看后书面报价。`]],
    blocks: [{ type: 'phead', lead: `每款锁一个价格，已含安装：<b>S$${R.low} 至 S$${R.high}</b>。仅有的附加费用列于下方，每笔都会在出发前写进书面报价。`, ctas: [CTA.quote, CTA.orderDark] },
      { type: 'compare', eyebrow: '价目表', h: '每款锁，含安装' }, { type: 'extras', tone: 'soft', h: '附加费用（仅在适用时）' },
      { type: 'table', h: '价格示例', head: ['情况', '计算方式', '总价'], rows: [['信箱可开，改免钥匙', `P2 S$${PRODUCTS[1].price}`, `<b>S$${PRODUCTS[1].price}</b>`], ['丢钥匙，换免钥匙锁', `P2 S$${PRODUCTS[1].price} + 开锁 S$${P.lostKeyPerUnit}`, `<b>S$${PRODUCTS[1].price + P.lostKeyPerUnit}</b>`], ['深夜丢钥匙，紧急', `P2 + 开锁 + 紧急 S$${P.urgentPerVisit}`, `<b>S$${PRODUCTS[1].price + P.lostKeyPerUnit + P.urgentPerVisit}</b>`]] },
      { type: 'faq', tone: 'soft', h: '价格常见问题' }, { type: 'related', links: [['全部锁款', '/zh/products/'], ['信箱钥匙丢失', '/zh/lost-letterbox-key/'], ['在线下单', '/zh/order/']] }] }));

  pages.push(page({ path: '/zh/lost-letterbox-key/', alt: '/lost-letterbox-key/', key: 'lost', heroTheme: 'dark', preload: '/assets/img/hero/night', service: '信箱钥匙丢失开锁及换锁',
    title: `信箱钥匙丢失 新加坡 | 开锁换锁 S$${lowLost} 起，24 小时`, desc: `信箱钥匙丢了？一次上门开锁并换新锁，全包 S$${lowLost} 起。24 小时服务，证件只查看不复印，装好确认后才付款。`,
    h1: '信箱钥匙丢失', crumbs: crumbs(['信箱钥匙丢失', '/zh/lost-letterbox-key/']), faqs: [FAQ_ZH.lost, FAQ_ZH.open24, ['需要什么证件？', '任何能证明您是该单位住户、屋主、租户或获授权人士的证件，例如身份证或地址相符的租约。我们只在现场查看，绝不复印或拍照。'], FAQ_ZH.pay],
    blocks: [{ type: 'panel', img: 'night', theme: 'dark', short: true, h: '信箱钥匙丢了？', kicker: '24 小时 · 全年无休', sub: `一次上门开锁并换新锁，全包 S$${lowLost} 起。紧急 +S$${P.urgentPerVisit}，没有夜间加价。`, stats: [[`S$${lowLost}`, '起，全包'], ['1', '次上门'], ['24 小时', '任何一天']], ctas: [CTA.urgent, CTA.call] },
      { type: 'promise' }, { type: 'steps', h: '丢钥匙开锁流程', items: [['WhatsApp 发照片', '信箱门 + 邮区号码。'], ['书面报价', '出发前确认，日夜都可以。'], ['查看证件', '住户、屋主、租户或获授权人士。'], ['开锁 + 换新锁', '通常改用免钥匙锁，避免再丢。'], ['您付款', '装好确认后才付款。']] },
      { type: 'products', tone: 'soft', filter: 'all', h: '这次换成免钥匙锁', filters: true }, { type: 'faq', h: '丢钥匙常见问题' }, band('信箱打不开？我们随时待命。')] }));

  pages.push(page({ path: '/zh/letterbox-lock-replacement/', alt: '/letterbox-lock-replacement/', key: 'replacement', heroTheme: 'light', preload: '/assets/img/hero/lobby', service: '信箱锁更换',
    title: `信箱锁更换 新加坡 | 含安装 S$${R.low} 起，24 小时`, desc: `组屋、BTO、公寓及有地住宅信箱锁更换。根据照片确认尺寸，含安装 S$${R.low} 起，保修 1 年，装好确认后才付款。`,
    h1: '信箱锁更换', crumbs: crumbs(['信箱锁更换', '/zh/letterbox-lock-replacement/']), faqs: [FAQ_ZH.when, FAQ_ZH.match, FAQ_ZH.approval, FAQ_ZH.warranty],
    blocks: [{ type: 'panel', img: 'lobby', theme: 'light', short: true, h: '信箱锁更换', kicker: '组屋 · BTO · 公寓 · 有地住宅', sub: '一张照片配对，15–30 分钟装好，看完视频才付款。', stats: [[`S$${R.low}`, '起，含安装'], ['9', '款'], ['1 年', '保修']], ctas: [CTA.quote, CTA.order] },
      { type: 'promise' }, { type: 'products', tone: 'soft', filter: 'all', h: '选择替换锁款', filters: true, ask: true }, { type: 'gallery', h: '近期案例' }, { type: 'faq', tone: 'soft', h: '换锁常见问题' }, band()] }));
  return pages;
}

export function productPageZh(p) {
  const d = p.zh;
  return page({ path: `/zh/products/${p.slug}/`, alt: `/products/${p.slug}/`, key: 'prod-' + p.id, products: [p], ogType: 'product',
    title: `${p.id} ${d.name} | 信箱锁含安装 S$${p.price}`, desc: `${d.short}含安装 S$${p.price}，${p.power === 'none' ? '免电池' : '纽扣电池'}，保修 1 年。适合：${d.best}`,
    h1: `${p.id} ${d.name}`, crumbs: crumbs(['锁款与价格', '/zh/products/'], [d.name, `/zh/products/${p.slug}/`]), image: `/assets/img/gallery/${p.img}`, faqs: [FAQ_ZH.match, FAQ_ZH.pay, FAQ_ZH.warranty],
    blocks: [{ type: 'productHero', p }, { type: 'promise' }, { type: 'productBody', p }, { type: 'faq', tone: 'soft', h: '下单前须知' },
      { type: 'related', links: [['全部锁款与价格', '/zh/products/'], [p.cat === 'digital' ? '电子信箱锁' : '免电池密码锁', p.cat === 'digital' ? '/zh/digital-letterbox-lock/' : '/zh/no-battery-letterbox-lock/'], ['价目表', '/zh/letterbox-lock-price/']] }] });
}
