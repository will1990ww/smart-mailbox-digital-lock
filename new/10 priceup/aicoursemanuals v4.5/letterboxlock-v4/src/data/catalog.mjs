/**
 * Product catalogue. Prices are owner-supplied and approved (S$75–S$120 incl. installation, updated by the owner December 2026; see CLAIMS.prices).
 * `photo` is the product's own image in src/assets/img/products/ (see src/data/assets.mjs). If that file is missing,
 * the card falls back to the category `image`, so a card never shows a broken picture.
 * Chinese fields (zh, zhShort, zhOpens, zhBest, zhNote) are translations of the same facts (V4.2).
 * Replace sample photos with real product photos: see docs/ASSET-GUIDE.md.
 */
export const CATEGORIES = {
  combination: { en: 'Combination (no battery)', zh: '密码锁（免电池）', image: 'sample-combination-dial-lock' },
  digital: { en: 'Digital keypad', zh: '电子触摸锁', image: 'sample-digital-keypad-lock' },
  key: { en: 'Key lock', zh: '钥匙锁', image: 'sample-hdb-letterbox-wall' },
};

export const PRODUCTS = [
  { id: 'P2', photo: 'product-p2-battery-free-combination', cat: 'combination', price: 75, battery: false, opens: '3-digit code you set', colours: ['Black', 'White', 'Silver'], popular: true,
    name: 'Battery-Free Combination', zh: '免电池密码锁',
    zhShort: '无钥匙、免电池。有人搬走时只需改密码，不必换锁。', zhOpens: '自设 3 位数密码', zhBest: '全家共用信箱；房东在租客之间更换', zhNote: '没有备用钥匙，请妥善保管密码。',
    short: 'No key, no battery. Change the code instead of the lock when someone moves out.',
    best: 'Families sharing access; landlords between tenants.', note: 'No backup key: keep the code safe.' },
  { id: 'P3', photo: 'product-p3-combination-backup-key', cat: 'combination', price: 80, battery: false, opens: '3-digit code + backup key', colours: ['Black', 'White'],
    name: 'Combination + Backup Key', zh: '密码锁 + 备用钥匙',
    zhShort: '日常免钥匙，忘记密码时可用钥匙找回。', zhOpens: '3 位数密码 + 备用钥匙', zhBest: '想要免钥匙方便，又想有保障',
    short: 'Keyless every day, with a key that recovers a forgotten code.', best: 'Keyless convenience with a safety net.' },
  { id: 'P4', photo: 'product-p4-wt-digital-touch-pin', cat: 'digital', price: 85, battery: true, opens: 'Touch keypad, 4–14 digit PIN', colours: ['Black'],
    name: 'WT Digital Touch-PIN Lock', zh: 'WT 触摸屏电子锁',
    zhShort: '电子触摸键盘，可设较长密码，并有低电量提醒。', zhOpens: '触摸键盘，4–14 位密码', zhBest: '室内组屋及公寓信箱的现代电子锁', zhNote: '使用纽扣电池。不建议用于会直接淋雨的信箱。',
    short: 'Electronic keypad with a long PIN and a low-battery warning.', best: 'A modern keypad for indoor HDB and condo mailboxes.', note: 'Uses a coin battery. Not recommended where rain hits the lock.' },
  { id: 'P1', photo: 'product-p1-traditional-key-lock', cat: 'key', price: 75, battery: false, opens: 'Key (2 keys supplied)', colours: ['Silver'],
    name: 'Traditional Key Lock', zh: '传统钥匙锁',
    zhShort: '同款替换的钥匙凸轮锁，适合标准组屋信箱。', zhOpens: '钥匙（附 2 把）', zhBest: '习惯用钥匙的住户；换租客时快速更换',
    short: 'Like-for-like keyed cam lock for standard HDB letterboxes.', best: 'Anyone who prefers a key; quick swaps between tenants.' },
  { id: 'P5', photo: 'product-p5-ergonomic-combination', cat: 'combination', price: 85, battery: false, opens: '3-digit code, large dials + recovery key', colours: ['Black'],
    name: 'Ergonomic Combination Lock', zh: '大转轮密码锁',
    zhShort: '大号易握转轮，数字清晰。', zhOpens: '3 位数密码，大转轮 + 找回钥匙', zhBest: '年长者，或觉得小转轮难转的人',
    short: 'Large easy-grip dials with clear numbers.', best: 'Seniors, or anyone who finds small dials hard to turn.' },
  { id: 'P6', photo: 'product-p6-zinc-alloy-combination', cat: 'combination', price: 90, battery: false, opens: '3-digit code + recovery key', colours: ['Silver'],
    name: 'Zinc Alloy Combination Lock', zh: '锌合金密码锁',
    zhShort: '锌合金锁身，适合户外及高频使用的信箱。', zhOpens: '3 位数密码 + 找回钥匙', zhBest: '有地住宅门柱信箱及会淋雨的信箱',
    short: 'Zinc-alloy body for outdoor and heavy-use mailboxes.', best: 'Landed gate-post and rain-exposed mailboxes.' },
  { id: 'P7', photo: 'product-p7-horizontal-digital', cat: 'digital', price: 90, battery: true, opens: 'Touch keypad, 4-digit PIN', colours: ['Black'],
    name: 'Horizontal Digital Lock', zh: '横向电子锁',
    zhShort: '紧凑横向键盘，适合窄小或较矮的信箱门。', zhOpens: '触摸键盘，4 位数密码', zhBest: '装不下直立键盘的小门', zhNote: '使用纽扣电池。',
    short: 'Compact horizontal keypad for narrow or short doors.', best: 'Doors too small for a vertical keypad.', note: 'Uses a coin battery.' },
  { id: 'P8', photo: 'product-p8-4-digit-high-security', cat: 'combination', price: 100, battery: false, opens: '4-digit code (10,000 combinations) + recovery key', colours: ['Black'],
    name: '4-Digit High Security', zh: '四位数高安全密码锁',
    zhShort: '4 个转轮、10,000 种组合，免电池。', zhOpens: '4 位数密码（10,000 种组合）+ 找回钥匙', zhBest: '曾发生信件被偷或信箱被撬的楼栋',
    short: 'Four dials and 10,000 combinations, no battery.', best: 'Blocks that have had mail theft or tampering.' },
  { id: 'P9', photo: 'product-p9-4-digit-zinc-alloy', cat: 'combination', price: 120, battery: false, opens: '4-digit code + recovery key', colours: ['Silver'],
    name: '4-Digit Zinc Alloy', zh: '四位数锌合金密码锁',
    zhShort: '全系列最坚固的锁身，10,000 种组合。', zhOpens: '4 位数密码 + 找回钥匙', zhBest: '露天、高频使用的信箱',
    short: 'Toughest body in the range with 10,000 combinations.', best: 'Exposed, high-use mailboxes.' },
];

export const byId = Object.fromEntries(PRODUCTS.map(p => [p.id, p]));
export const priceRange = () => ({ low: Math.min(...PRODUCTS.map(p => p.price)), high: Math.max(...PRODUCTS.map(p => p.price)) });

/** Quote form options (value → label). Values are used in the WhatsApp message. */
export const SERVICES = [
  ['replace', 'Replace my letterbox lock'],
  ['lost-key', 'Lost key / locked mailbox'],
  ['repair', 'Jammed, stiff or broken lock'],
  ['new', 'Install a lock on a new mailbox'],
  ['bulk', 'Several units / whole block'],
];
/** Chinese labels for the quote form options (same values as the English lists). */
export const LABELS_ZH = {
  replace: '更换信箱锁', 'lost-key': '钥匙丢失 / 信箱锁住', repair: '锁卡住、难转或损坏', new: '新信箱装锁', bulk: '多个单位 / 整座楼',
  hdb: '组屋 / BTO', condo: '公寓', landed: '有地住宅 / 户外', commercial: '商业物业',
  standard: '下一个可上门时间', urgent: '紧急（尽快上门）', flexible: '先报价',
  Black: '黑色', White: '白色', Silver: '银色',
};
export const PROPERTY = [['hdb', 'HDB / BTO'], ['condo', 'Condominium'], ['landed', 'Landed / outdoor'], ['commercial', 'Commercial']];
export const TIMING = [['standard', 'Next available visit'], ['urgent', 'Urgent (as soon as possible)'], ['flexible', 'Just a quote for now']];
