/**
 * BUSINESS FACTS: the single source of truth for every statement the website makes about the business.
 *
 * Registered business name and UEN supplied by the owner (December 2026): Letterbox Locksmith Service, UEN 53231990A.
 * Other values come from the owner's live website (www.letterboxlock.sg), the owner's homepage file ("index 32.html")
 * and the owner's public Carousell profile. The owner confirmed all of them for V4 in November 2026
 * (prices S$75–S$120 incl. installation, updated December 2026; extras, bulk discounts, hours, promises, review counts),
 * so every claim has `approved: true`.
 *
 * `zh` is the Chinese wording of the same approved fact (V4.2). Have a native speaker check it before launch.
 * If a fact changes, edit both `text` and `zh`. `npm run launch-check` lists any claim set back to `approved: false`.
 */
export const SITE = {
  url: 'https://www.letterboxlock.sg',
  name: 'Letterbox Locksmith Service',          // registered business name: header, titles, footer, structured data
  legalName: 'Letterbox Locksmith Service',
  uen: '53231990A',                             // Singapore Unique Entity Number (ACRA)
  formerName: 'Letterbox Lock Singapore',       // previous website name, kept only as schema alternateName
  tagline: 'Letterbox lock specialist · Singapore',
  taglineZh: '新加坡信箱锁专业服务',
  phone: '+6583417888',          // E.164, used for tel: links and structured data
  phoneDisplay: '+65 8341 7888',
  whatsapp: '6583417888',        // digits only, used for wa.me links
  locale: 'en_SG',
  updated: '2026-12-01',         // shown as "Last updated" and used in the sitemap
};

/** Claims shown on the site. Edit text here; pages read from this file. */
export const CLAIMS = {
  registration: { approved: true, text: 'Letterbox Locksmith Service is a registered business in Singapore (UEN 53231990A)', zh: 'Letterbox Locksmith Service 为新加坡注册商家（UEN 53231990A）', source: 'owner, December 2026' },
  phone: { approved: true, text: 'Phone and WhatsApp: +65 8341 7888', zh: '电话与 WhatsApp：+65 8341 7888', source: 'live site' },
  hours: { approved: true, text: 'Open 24 hours, every day, including public holidays', zh: '24 小时营业，全年无休，包括公共假期', source: 'live site', schemaHours: { opens: '00:00', closes: '23:59' } },
  area: { approved: true, text: 'Islandwide: all HDB towns, condominiums and landed estates in Singapore', zh: '全岛服务：所有组屋区、公寓及有地住宅', source: 'live site' },
  payLast: { approved: true, text: 'You pay only after you have seen the new lock working', zh: '看到新锁正常运作后您才付款', source: 'live site' },
  noFitNoFee: { approved: true, text: 'If the model we confirm from your photo does not fit, you pay nothing', zh: '如果我们根据照片确认的型号装不上，您无需付任何费用', source: 'live site' },
  warranty: { approved: true, text: '1-year warranty on the lock and the installation', zh: '锁和安装保修 1 年', source: 'live site', months: 12 },
  installTime: { approved: true, text: 'Most installations take 15–30 minutes on site', zh: '大部分安装在现场 15–30 分钟完成', source: 'live site' },
  leadTime: { approved: true, text: 'Standard visits are usually within a day or two, on our route through your area', zh: '标准上门通常在一两天内，按路线经过您的地区', source: 'live site' },
  payment: { approved: true, text: 'PayNow, bank transfer or cash', zh: 'PayNow、银行转账或现金', source: 'live site' },
  idCheck: { approved: true, text: 'For locked mailboxes we sight ID or proof of address on site before opening. We never copy or photograph it.', zh: '开启锁住的信箱前，我们会在现场查看身份证件或住址证明，绝不复印或拍照。', source: 'live site' },
  since: { approved: true, text: 'Selling and installing letterbox locks on Carousell since 2015', zh: '自 2015 年起在 Carousell 销售及安装信箱锁', source: 'Carousell profile', year: 2015 },
  specialist: { approved: true, text: 'We work on letterbox and mailbox locks only (no door, gate, car or safe locks)', zh: '我们只做信箱锁（不做门锁、闸门、汽车或保险箱锁）', source: 'live site' },
  ratings: { approved: true, source: 'Owner-supplied counts, November 2026',
    google: { value: '5.0', count: 47, url: 'https://share.google/5KrhSxfXfAv1PAbaV' },
    carousell: { value: '4.99', count: 120, url: 'https://www.carousell.sg/u/carosalesg/' }, asOf: 'November 2026' },
  reviews: { approved: true, source: 'Carousell seller profile (copied word for word)' },
  prices: { approved: true, text: 'Prices include the lock and installation', zh: '价格已包含锁和安装', source: 'owner price list, December 2026 (P1 S$75 to P9 S$120)' },
  extras: { approved: true, source: 'live site' },
  bulk: { approved: true, source: 'live site' },
};

/** Extra charges (Singapore dollars). Shown on the price page and used in the quote estimate. */
export const EXTRAS = {
  lostKeyPerUnit: 25,     // opening a locked mailbox
  jammedFromPerUnit: 25,  // jammed / seized, "from"
  urgentPerVisit: 10,     // special trip outside the planned route
  callOut: 0,             // no call-out fee
};

/** Bulk discount on lock prices. */
export const BULK = { tiers: [{ min: 10, rate: 0.10 }, { min: 5, rate: 0.05 }], quoteFrom: 20 };

/** Customer reviews copied word for word from the Carousell profile. Never edit customer wording. */
export const REVIEWS = [
  { who: 'shu.weaan', when: 'Sept 2026', job: 'Lost-key opening + digital lock',
    text: "I've lost my letterbox key and I chanced upon this seller to do a replacement. I compared it to a few other companies and I would say they had the best offer and service was very fast. 10/10 would recommend!" },
  { who: '5enorita', when: 'Oct 2026', job: 'Battery-free keyless lock, supply + install',
    text: 'Very prompt in replying msgs and explaining my queries. My lock is replaced the very next day. Workmanship is also excellent. Definitely recommend his service 👍' },
  { who: 'savage', when: 'Oct 2026', job: 'Combination lock replacement + unlocking',
    text: 'Value for money the seller is a accommodating installer. his response is fast and his service is good too. recommended.' },
  { who: 'firenze.singapore', when: 'Sept 2026', job: 'Digital passcode letterbox lock',
    text: 'Excellent seller. Fast and prompt replies. Highly recommended! Thank you for the hassle free deal.' },
];

/**
 * "Recent jobs" gallery (homepage, English and Chinese). Each entry points at an image in src/assets/img/projects/
 * (listed in src/data/assets.mjs). An entry is published only when its image has `sample: false`, so the sample
 * placeholders are never presented as completed work. To use a slot: replace the photo file (same name), set
 * `sample: false` in assets.mjs, and edit the captions below to describe the real job (estate and job type).
 * Preview the gallery with samples locally: SHOW_SAMPLE_PROJECTS=1 npm run dev
 */
export const JOB_PHOTOS = [
  { image: 'project-01-hdb-keyless-upgrade', caption: 'Keyless upgrade, HDB letterbox', captionZh: '组屋信箱免钥匙升级' },
  { image: 'project-02-bto-block-replacement', caption: 'Block-wide replacement, BTO lift lobby', captionZh: 'BTO 电梯大堂整排换锁' },
  { image: 'project-03-lost-key-opening', caption: 'Lost-key opening and new lock, HDB', captionZh: '组屋丢钥匙开锁并换新锁' },
  { image: 'project-04-digital-lock-install', caption: 'Digital keypad lock installed', captionZh: '电子键盘锁安装' },
  { image: 'project-05-condo-combination-upgrade', caption: 'Combination upgrade, condo mailbox', captionZh: '公寓信箱密码锁升级' },
  { image: 'project-06-mcst-bulk-mail-room', caption: 'MCST bulk job, condo mail room', captionZh: '公寓信箱间 MCST 批量工程' },
  { image: 'project-07-jammed-lock-replaced', caption: 'Jammed lock replaced, HDB corridor', captionZh: '组屋走廊卡锁更换' },
  { image: 'project-08-landed-outdoor-lock', caption: 'Outdoor zinc-alloy lock, landed home', captionZh: '有地住宅户外锌合金锁' },
];
