/**
 * SINGLE SOURCE OF TRUTH
 * Every price, model name, phone number, rating and area on the website is read from this file.
 * Change it here, run `npm run build`, and every page, schema block, sitemap and the order
 * configurator update together. Never type a price directly into a page.
 */

export const SITE = {
  url: 'https://www.letterboxlock.sg',
  brand: 'Letterbox Lock Singapore',          // public trading name (no UEN / registered name shown, by owner decision)
  brandZh: '新加坡信箱锁',
  gbpName: 'letterbox locksmith service',     // how the Google profile is currently listed (align it, see docs/GBP-AND-REVIEWS.md)
  phone: '+6583417888',
  phoneDisplay: '+65 8341 7888',
  phoneShort: '8341 7888',
  whatsapp: '6583417888',
  hours: '24 hours, every day, including public holidays',
  payment: ['PayNow', 'Bank transfer', 'Cash'],
  languages: ['English', 'Chinese'],
  sinceYear: 2015,
  updated: '2026-10-27',                      // shown on pages and used for <lastmod>
  links: {
    google: 'https://share.google/5KrhSxfXfAv1PAbaV',   // replace with the official "Ask for reviews" link from the GBP dashboard
    carousell: 'https://www.carousell.sg/u/carosalesg/',
  },
  ratings: {
    google: { value: 5.0, count: 28 },
    carousell: { value: 4.99, count: 135 },
    asOf: 'Oct 2026',
  },
};

/** Pricing rules. ⚠ OWNER SIGN-OFF REQUIRED: confirm against your current price list before launch. */
export const PRICING = {
  currency: 'SGD',
  lostKeyPerUnit: 25,         // opening a locked mailbox, per unit
  jammedFromPerUnit: 25,      // jammed / damaged, "from" price per unit
  urgentPerVisit: 10,         // special trip outside the planned route, any hour
  bulk: [ { min: 10, rate: 0.10 }, { min: 5, rate: 0.05 } ], // applied to lock prices only
  quoteFrom: 20,              // 20+ units = written quote after survey
  warrantyMonths: 12,
};

/**
 * Products. One record per model: same ID, name and price on every page.
 * `specsPending` lists specs that are confirmed in the written quote rather than published.
 */
export const PRODUCTS = [
  { id: 'P1', slug: 'p1-traditional-key-lock', price: 50, colours: ['Silver'], cat: 'key', power: 'none', digits: null, top: false,
    img: 'p1-traditional-key-letterbox-lock.jpg',
    en: { name: 'Traditional Key Lock', short: 'Classic keyed cam lock. The standard like-for-like HDB replacement.',
      best: 'Anyone happy with a key, and landlords wanting a quick swap between tenants.',
      access: 'Key', backup: 'Spare key included', supplied: '2 keys',
      pros: ['Lowest price in the range', 'Nothing to charge, reset or remember', 'Familiar for elderly residents'],
      cons: ['Keys can be lost again', 'Copies must be cut for each family member'],
      notFor: 'If losing keys is why you are here, a keyless model will serve you better.' },
    zh: { name: '传统钥匙锁', short: '经典钥匙凸轮锁，组屋信箱标准的同款替换。', best: '习惯用钥匙的住户，以及换租客时需要快速换锁的房东。',
      access: '钥匙', backup: '附备用钥匙', supplied: '2 把钥匙',
      pros: ['全系列最低价', '无需充电、重设或记密码', '年长者用得惯'], cons: ['钥匙可能再次遗失', '每位家人都要另配钥匙'],
      notFor: '如果您正是因为丢钥匙而来，免钥匙款会更适合您。' } },
  { id: 'P2', slug: 'p2-battery-free-combination', price: 50, colours: ['Black', 'White', 'Silver'], cat: 'combination', power: 'none', digits: 3, top: true, popular: true,
    img: 'p2-battery-free-combination-lock.jpg',
    en: { name: 'Battery-Free Combination', short: 'No key, no battery. Set your own 3-digit code.',
      best: 'Families sharing access who never want to cut another key.',
      access: '3-digit code', backup: 'None (code only)', supplied: 'Lock set to your chosen code',
      pros: ['No key and no battery', 'Change the code instead of the lock', 'Three colours'],
      cons: ['No backup if the code is forgotten', '3 digits = 1,000 combinations'],
      notFor: 'If you worry about forgetting codes, choose P3 with a backup key.' },
    zh: { name: '免电池密码锁', short: '无钥匙、免电池，自设 3 位数密码。', best: '全家共用信箱、不想再配钥匙的家庭。',
      access: '3 位数密码', backup: '无（仅密码）', supplied: '按您选的密码设定',
      pros: ['无钥匙、免电池', '下次只改密码，不必换锁', '三种颜色'], cons: ['忘记密码时没有备用钥匙', '3 位数 = 1,000 种组合'],
      notFor: '如果担心忘记密码，请选附备用钥匙的 P3。' } },
  { id: 'P3', slug: 'p3-combination-backup-key', price: 55, colours: ['Black', 'White'], cat: 'combination', power: 'none', digits: 3, top: false,
    img: 'p3-combination-backup-key-lock.jpg',
    en: { name: 'Combination + Backup Key', short: 'Keyless every day, with a backup key that recovers a forgotten code.',
      best: 'Keyless convenience with a safety net.',
      access: '3-digit code', backup: 'Key recovers a forgotten code', supplied: 'Lock + code-recovery key',
      pros: ['Keyless daily use', 'Backup key if the code is forgotten', 'Black or white'],
      cons: ['Keep the backup key somewhere safe', '3 digits = 1,000 combinations'],
      notFor: 'If you want the widest code range, look at P8.' },
    zh: { name: '密码锁 + 备用钥匙', short: '日常免钥匙开启，忘记密码时可用备用钥匙找回。', best: '想要免钥匙方便、又想有保障的住户。',
      access: '3 位数密码', backup: '钥匙可找回密码', supplied: '锁 + 密码找回钥匙',
      pros: ['日常免钥匙', '忘记密码有备用钥匙', '黑色或白色'], cons: ['备用钥匙需妥善保管', '3 位数 = 1,000 种组合'],
      notFor: '如需最多密码组合，请看 P8。' } },
  { id: 'P4', slug: 'p4-wt-digital-touch-pin-lock', price: 60, colours: ['Black'], cat: 'digital', power: 'battery', digits: '4–14', top: true, brand: 'WT',
    img: 'p4-wt-digital-touch-pin-lock.jpg',
    en: { name: 'WT Digital Touch-PIN Lock', short: 'WT electronic touch keypad. Choose a PIN of 4 to 14 digits.',
      best: 'Anyone who wants a modern digital lock and doesn’t mind a coin battery.',
      access: 'Touch PIN', backup: 'Confirmed in your written quote', supplied: 'Lock + battery fitted',
      pros: ['Fast to use in a dim corridor', 'Long PIN option (4–14 digits)', 'Low-battery warning'],
      cons: ['Needs a coin battery', 'Not recommended for mailboxes in direct rain'],
      notFor: 'For fully exposed outdoor mailboxes, choose a zinc-alloy mechanical model (P6 or P9).' },
    zh: { name: 'WT 触摸屏电子密码锁', short: 'WT 电子触摸键盘，可设 4 至 14 位密码。', best: '喜欢现代电子锁、不介意使用纽扣电池的住户。',
      access: '触摸密码', backup: '以书面报价为准', supplied: '锁 + 已装电池',
      pros: ['走廊光线暗也能快速开启', '密码可设 4–14 位', '低电量提醒'], cons: ['需要纽扣电池', '不建议用于直接淋雨的信箱'],
      notFor: '完全露天的信箱，请选锌合金机械款（P6 或 P9）。' } },
  { id: 'P5', slug: 'p5-ergonomic-combination-lock', price: 60, colours: ['Black'], cat: 'combination', power: 'none', digits: 3, top: false,
    img: 'p5-ergonomic-combination-lock.jpg',
    en: { name: 'Ergonomic Combination Lock', short: 'Large easy-grip dials and clear numerals, with code recovery.',
      best: 'Seniors, or anyone who finds small dials hard to turn.',
      access: '3-digit code', backup: 'Key recovers the code only', supplied: 'Lock + code-recovery key',
      pros: ['Large dials, easy to grip', 'High-contrast numerals', 'Code-recovery key'],
      cons: ['Larger body than standard locks', 'Recovery key does not open the lock'],
      notFor: 'For narrow doors, ask us to check the fit from your photo first.' },
    zh: { name: '大转轮易握密码锁', short: '大号易握转轮、数字清晰，可找回密码。', best: '年长者，或觉得小转轮不好转的住户。',
      access: '3 位数密码', backup: '钥匙仅用于找回密码', supplied: '锁 + 密码找回钥匙',
      pros: ['大转轮，容易握', '高对比度数字', '密码找回钥匙'], cons: ['锁身比标准款大', '找回钥匙不能直接开锁'],
      notFor: '窄门请先发照片让我们确认。' } },
  { id: 'P6', slug: 'p6-zinc-alloy-combination-lock', price: 65, colours: ['Silver'], cat: 'combination', power: 'none', digits: 3, top: false,
    img: 'p6-zinc-alloy-combination-lock.jpg',
    en: { name: 'Zinc Alloy Combination Lock', short: 'Zinc-alloy body for outdoor and heavy-use mailboxes.',
      best: 'Landed gate-post and corridor mailboxes exposed to rain.',
      access: '3-digit code', backup: 'Key recovers the code only', supplied: 'Lock + code-recovery key',
      pros: ['Zinc-alloy body', 'Larger dials', 'Suited to rain-exposed boxes'],
      cons: ['Silver finish only', '3 digits = 1,000 combinations'],
      notFor: 'If you need maximum security outdoors, choose P9.' },
    zh: { name: '锌合金密码锁', short: '锌合金锁身，适合户外及高频使用的信箱。', best: '有地住宅门柱信箱，以及会淋雨的走廊信箱。',
      access: '3 位数密码', backup: '钥匙仅用于找回密码', supplied: '锁 + 密码找回钥匙',
      pros: ['锌合金锁身', '较大转轮', '适合淋雨的信箱'], cons: ['只有银色', '3 位数 = 1,000 种组合'],
      notFor: '户外需要最高安全，请选 P9。' } },
  { id: 'P7', slug: 'p7-horizontal-digital-lock', price: 65, colours: ['Black'], cat: 'digital', power: 'battery', digits: 4, top: false,
    img: 'p7-horizontal-digital-lock.jpg',
    en: { name: 'Horizontal Digital Lock', short: 'Compact horizontal keypad for narrow or short mailbox doors.',
      best: 'Doors too narrow or short for a vertical keypad.',
      access: 'Touch PIN', backup: 'Confirmed in your written quote', supplied: 'Lock + battery fitted',
      pros: ['Fits narrow and short doors', 'Electronic PIN', 'Compact footprint'],
      cons: ['Needs a coin battery', '4-digit PIN'],
      notFor: 'If your door takes a vertical keypad, P4 is the more common body and spares are easier.' },
    zh: { name: '横向电子密码锁', short: '紧凑横向键盘，适合窄小或较短的信箱门。', best: '装不下直立键盘的窄门或矮门。',
      access: '触摸密码', backup: '以书面报价为准', supplied: '锁 + 已装电池',
      pros: ['适合窄门和矮门', '电子密码', '体积小巧'], cons: ['需要纽扣电池', '4 位数密码'],
      notFor: '如果您的门装得下直立键盘，P4 更常见，零件也更容易找。' } },
  { id: 'P8', slug: 'p8-4-digit-high-security', price: 75, colours: ['Black'], cat: 'combination', power: 'none', digits: 4, top: true,
    img: 'p8-4-digit-high-security-lock.jpg',
    en: { name: '4-Digit High Security', short: '4 dials, 10,000 combinations, no battery.',
      best: 'Blocks that have had mail theft or tampering.',
      access: '4-digit code', backup: 'Key recovers the code only', supplied: 'Lock + code-recovery key',
      pros: ['10,000 combinations', 'No battery', 'Code-recovery key'],
      cons: ['Black finish only', 'Recovery key does not open the lock'],
      notFor: 'For exposed outdoor boxes, the zinc-alloy P9 is tougher.' },
    zh: { name: '四位数高安全密码锁', short: '4 个转轮、10,000 种组合，免电池。', best: '曾发生信件被偷或信箱被撬的组屋。',
      access: '4 位数密码', backup: '钥匙仅用于找回密码', supplied: '锁 + 密码找回钥匙',
      pros: ['10,000 种组合', '免电池', '密码找回钥匙'], cons: ['只有黑色', '找回钥匙不能直接开锁'],
      notFor: '露天信箱请选更坚固的锌合金 P9。' } },
  { id: 'P9', slug: 'p9-4-digit-zinc-alloy', price: 85, colours: ['Silver'], cat: 'combination', power: 'none', digits: 4, top: false,
    img: 'p9-4-digit-zinc-alloy-lock.jpg',
    en: { name: '4-Digit Zinc Alloy', short: 'Our toughest build: zinc alloy plus 10,000 combinations.',
      best: 'Exposed, high-use mailboxes that need the widest code range.',
      access: '4-digit code', backup: 'Key recovers the code only', supplied: 'Lock + code-recovery key',
      pros: ['Toughest body in the range', '10,000 combinations', 'No battery'],
      cons: ['Highest price in the range', 'Silver finish only'],
      notFor: 'For an indoor HDB lobby, P8 gives the same code range for less.' },
    zh: { name: '四位数锌合金密码锁', short: '最坚固的款式：锌合金锁身 + 10,000 种组合。', best: '户外、高频使用且需要最多密码组合的信箱。',
      access: '4 位数密码', backup: '钥匙仅用于找回密码', supplied: '锁 + 密码找回钥匙',
      pros: ['全系列最坚固', '10,000 种组合', '免电池'], cons: ['全系列最高价', '只有银色'],
      notFor: '室内组屋大堂用 P8 即可，密码组合相同、价格更低。' } },
];

export const COLOURS_ZH = { Black: '黑色', White: '白色', Silver: '银色' };

/** Reviews copied word for word from the Carousell seller profile. Never edit customer wording. */
export const REVIEWS = [
  { who: 'shu.weaan', job: 'Lost-key opening + digital lock', date: '2026-09', dateLabel: 'Sept 2026', source: 'carousell',
    text: "I've lost my letterbox key and I chanced upon this seller to do a replacement. I compared it to a few other companies and I would say they had the best offer and service was very fast. 10/10 would recommend!" },
  { who: '5enorita', job: 'Battery-free keyless lock, supply + install', date: '2026-10', dateLabel: 'Oct 2026', source: 'carousell',
    text: 'Very prompt in replying msgs and explaining my queries. My lock is replaced the very next day. Workmanship is also excellent. Definitely recommend his service 👍' },
  { who: 'savage', job: 'Combination lock replacement + unlocking', date: '2026-10', dateLabel: 'Oct 2026', source: 'carousell',
    text: 'Value for money the seller is a accommodating installer. his response is fast and his service is good too. recommended.' },
  { who: 'firenze.singapore', job: 'Digital passcode letterbox lock', date: '2026-09', dateLabel: 'Sept 2026', source: 'carousell',
    text: 'Excellent seller. Fast and prompt replies. Highly recommended! Thank you for the hassle free deal.' },
  { who: 'dontbsi', job: 'Battery-free keyless lock', date: '2026-10', dateLabel: 'Oct 2026', source: 'carousell',
    text: 'prompt rply... thank you for helping me out...recommended fast and efficient' },
  { who: 'kkk1989123', job: 'Combination lock, supply + installation', date: '2026-10', dateLabel: 'Oct 2026', source: 'carousell',
    text: 'Fantastic seller to deal with, highly recommended!!' },
];

/** Real completed jobs. Add one row per job. Town pages publish automatically at 3+ jobs in a town. */
export const JOBS = [
  { img: 'job-01-keyed-replacement-tampines-hdb.jpg', type: 'Keyed replacement', typeZh: '钥匙锁更换', town: 'Tampines', home: 'HDB', alt: 'Silver keyed lock fitted to a standard HDB letterbox door' },
  { img: 'job-02-block-wide-upgrade-punggol-hdb.jpg', type: 'Block-wide upgrade', typeZh: '整座升级', town: 'Punggol', home: 'HDB', alt: 'Row of HDB letterboxes after a block-wide lock replacement' },
  { img: 'job-03-combination-upgrade-bishan-condo.jpg', type: 'Combination upgrade', typeZh: '密码锁升级', town: 'Bishan', home: 'Condo', alt: 'Condominium mailbox with a new combination lock installed' },
  { img: 'job-04-lost-key-opening-bedok-hdb.jpg', type: 'Lost-key opening', typeZh: '丢失钥匙开锁', town: 'Bedok', home: 'HDB', alt: 'Close-up of a re-keyed HDB mailbox latch after opening' },
  { img: 'job-05-keyless-conversion-yishun-hdb.jpg', type: 'Keyless conversion', typeZh: '免钥匙改装', town: 'Yishun', home: 'HDB', alt: 'Battery-free code lock fitted after a lost key' },
  { img: 'job-06-mcst-bulk-job-woodlands-condo.jpg', type: 'MCST bulk job', typeZh: 'MCST 批量工程', town: 'Woodlands', home: 'Condo', alt: 'Condo mail room after a coordinated MCST bulk upgrade' },
  { img: 'job-07-jammed-lock-jurong-west-hdb.jpg', type: 'Jammed lock', typeZh: '卡锁处理', town: 'Jurong West', home: 'HDB', alt: 'Jammed HDB letterbox lock replaced and alignment corrected' },
  { img: 'job-08-digital-install-clementi-condo.jpg', type: 'Digital install', typeZh: '电子锁安装', town: 'Clementi', home: 'Condo', alt: 'WT touch-PIN digital lock installed on a condominium mailbox' },
];

/** Towns. `slug` becomes /letterbox-lock-<slug>/ once the town has TOWN_PAGE_MIN_JOBS real jobs. */
export const TOWN_PAGE_MIN_JOBS = 3;
export const TOWNS = [
  ['Ang Mo Kio','宏茂桥'],['Bedok','勿洛'],['Bishan','碧山'],['Boon Lay','文礼'],['Bukit Batok','武吉巴督'],['Bukit Merah','红山'],
  ['Bukit Panjang','武吉班让'],['Bukit Timah','武吉知马'],['Choa Chu Kang','蔡厝港'],['Clementi','金文泰'],['Geylang','芽笼'],['Hougang','后港'],
  ['Jurong East','裕廊东'],['Jurong West','裕廊西'],['Kallang','加冷'],['Marine Parade','马林百列'],['Pasir Ris','巴西立'],['Punggol','榜鹅'],
  ['Queenstown','女皇镇'],['Sembawang','三巴旺'],['Sengkang','盛港'],['Serangoon','实龙岗'],['Tampines','淡滨尼'],['Tengah','登加'],
  ['Toa Payoh','大巴窑'],['Woodlands','兀兰'],['Yishun','义顺'],
].map(([en, zh]) => ({ en, zh, slug: en.toLowerCase().replace(/\s+/g, '-') }));

/** MRT / LRT stations (station list as of October 2026). Used by the area search box. */
export const MRT = {
  NS: ['Jurong East','Bukit Batok','Bukit Gombak','Choa Chu Kang','Yew Tee','Kranji','Marsiling','Woodlands','Admiralty','Sembawang','Canberra','Yishun','Khatib','Yio Chu Kang','Ang Mo Kio','Bishan','Braddell','Toa Payoh','Novena','Newton','Orchard','Somerset','Dhoby Ghaut','City Hall','Raffles Place','Marina Bay','Marina South Pier'],
  EW: ['Pasir Ris','Tampines','Simei','Tanah Merah','Bedok','Kembangan','Eunos','Paya Lebar','Aljunied','Kallang','Lavender','Bugis','City Hall','Raffles Place','Tanjong Pagar','Outram Park','Tiong Bahru','Redhill','Queenstown','Commonwealth','Buona Vista','Dover','Clementi','Jurong East','Chinese Garden','Lakeside','Boon Lay','Pioneer','Joo Koon','Gul Circle','Tuas Crescent','Tuas West Road','Tuas Link','Expo','Changi Airport'],
  NE: ['HarbourFront','Outram Park','Chinatown','Clarke Quay','Dhoby Ghaut','Little India','Farrer Park','Boon Keng','Potong Pasir','Woodleigh','Serangoon','Kovan','Hougang','Buangkok','Sengkang','Punggol','Punggol Coast'],
  CC: ['Dhoby Ghaut','Bras Basah','Esplanade','Promenade','Nicoll Highway','Stadium','Mountbatten','Dakota','Paya Lebar','MacPherson','Tai Seng','Bartley','Serangoon','Lorong Chuan','Bishan','Marymount','Caldecott','Botanic Gardens','Farrer Road','Holland Village','Buona Vista','one-north','Kent Ridge','Haw Par Villa','Pasir Panjang','Labrador Park','Telok Blangah','HarbourFront','Keppel','Cantonment','Prince Edward Road','Bayfront','Marina Bay'],
  DT: ['Bukit Panjang','Cashew','Hillview','Hume','Beauty World','King Albert Park','Sixth Avenue','Tan Kah Kee','Botanic Gardens','Stevens','Newton','Little India','Rochor','Bugis','Promenade','Bayfront','Downtown','Telok Ayer','Chinatown','Fort Canning','Bencoolen','Jalan Besar','Bendemeer','Geylang Bahru','Mattar','MacPherson','Ubi','Kaki Bukit','Bedok North','Bedok Reservoir','Tampines West','Tampines','Tampines East','Upper Changi','Expo','Xilin (opening soon)','Sungei Bedok (opening soon)'],
  TE: ['Woodlands North','Woodlands','Woodlands South','Springleaf','Lentor','Mayflower','Bright Hill','Upper Thomson','Caldecott','Stevens','Napier','Orchard Boulevard','Orchard','Great World','Havelock','Outram Park','Maxwell','Shenton Way','Marina Bay','Gardens by the Bay','Tanjong Rhu','Katong Park','Tanjong Katong','Marine Parade','Marine Terrace','Siglap','Bayshore','Bedok South (opening soon)','Sungei Bedok (opening soon)'],
  BP: ['Choa Chu Kang','South View','Keat Hong','Teck Whye','Phoenix','Bukit Panjang','Petir','Pending','Bangkit','Fajar','Segar','Jelapang','Senja'],
  SK: ['Sengkang','Compassvale','Rumbia','Bakau','Kangkar','Ranggung','Cheng Lim','Farmway','Kupang','Thanggam','Fernvale','Layar','Tongkang','Renjong'],
  PG: ['Punggol','Cove','Meridian','Coral Edge','Riviera','Kadaloor','Oasis','Damai','Sam Kee','Teck Lee','Punggol Point','Samudera','Nibong','Sumang','Soo Teck'],
};

/** Helpers shared by templates and the build. */
export const priceRange = () => {
  const p = PRODUCTS.map(x => x.price);
  return { low: Math.min(...p), high: Math.max(...p) };
};
export const byId = Object.fromEntries(PRODUCTS.map(p => [p.id, p]));
export const jobsInTown = town => JOBS.filter(j => j.town === town);
