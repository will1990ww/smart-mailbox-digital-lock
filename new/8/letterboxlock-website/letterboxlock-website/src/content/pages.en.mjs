import { SITE, PRICING, PRODUCTS, priceRange } from '../data/site.mjs';

const R = priceRange(), P = PRICING;
const lowLost = R.low + P.lostKeyPerUnit;

/* ---------------------------------------------------------------- shared */
const CTA = {
  quote: { label: 'Send a photo for a quote', wa: 'quote', style: 'wa', icon: 'wa', ev: 'wa_hero' },
  order: { label: 'Order online', href: '/order/', style: 'light', ev: 'order_hero' },
  orderDark: { label: 'Order online', href: '/order/', style: 'outline', ev: 'order_page' },
  urgent: { label: 'WhatsApp a photo now', wa: 'urgent', style: 'wa', icon: 'wa', ev: 'wa_urgent' },
  call: { label: `Call ${SITE.phoneShort}`, href: `tel:${SITE.phone}`, style: 'light', icon: 'phone', ev: 'call_hero' },
  group: { label: 'Request a group quote', wa: 'group', style: 'wa', icon: 'wa', ev: 'wa_group' },
  prices: { label: 'See locks & prices', href: '/products/', style: 'light', ev: 'see_products' },
};
const bandOrder = (h = 'Ready when you are. Day or night.') => ({ type: 'band', h, p: 'Send one photo of the mailbox front. We reply with the right lock and a written price.', ctas: [CTA.quote, { ...CTA.order, style: 'light' }] });

export const FAQ = {
  cost: ['How much does a letterbox lock installation cost in Singapore?', `Supply and installation starts from S$${R.low} for a standard HDB or condo letterbox. If the mailbox is locked and the key is lost, opening adds S$${P.lostKeyPerUnit} per unit, so a typical open-and-replace job starts at S$${lowLost}. Digital touch-PIN models start at S$60 and the range tops out at S$${R.high}. Urgent installation adds S$${P.urgentPerVisit}. The final price is confirmed in writing after we review your photo.`],
  digitalVs: ['Digital letterbox lock or combination lock: which should I choose?', 'A digital touch-PIN lock is quicker in a dim corridor and accepts a longer PIN, but it runs on a coin battery. A mechanical combination lock never needs a battery, so it suits anyone who wants to fit it and forget it, and it is the better choice for mailboxes exposed to rain. Seven of our nine models are battery-free.'],
  open24: ['Are you really open 24 hours?', `Yes. We answer WhatsApp and phone round the clock, every day of the year, including public holidays. Late-night and early-morning lost-key openings are a regular part of what we do. Urgent installation at any hour carries a S$${P.urgentPerVisit} surcharge, stated in writing before we travel. There is no separate night rate and no emergency multiplier.`],
  lost: ['I lost my letterbox key. Can you help?', `Yes. We open the locked mailbox and fit a replacement lock in the same visit. Opening starts from S$${P.lostKeyPerUnit} per unit, and we verify on site that you are the resident, owner, tenant or an authorised person before anything is opened. ID is sighted only, never copied.`],
  pay: ['When do I pay?', 'After the job is done and you have confirmed it. We install the lock, send you a short video of it working, and you pay only once you are satisfied, by PayNow, cash or bank transfer. There is no deposit, nothing to pay online and no card details taken.'],
  warranty: ['Is there a warranty?', 'Yes. Every lock we supply and install carries a 1-year warranty covering the lock and our installation. If it fails under normal use within a year, we come back and fix or replace it at no charge, with no call-out fee. Keep the WhatsApp thread from your job; it is your proof of purchase.'],
  when: ['When should I change a letterbox lock that still works?', `When you move into a resale flat, when a tenant or domestic helper leaves, after a key goes missing, or if mail has been tampered with. Anyone who kept a key or knows the code can still open the box. A battery-free code lock (from S$${R.low}) lets you change the code instead of the lock next time.`],
  approval: ['Do I need HDB, town council or MCST approval to change my letterbox lock?', "Generally, changing the lock on your own unit's letterbox with a like-for-like fit does not need approval, as long as the letterbox itself is not altered. Rules can differ by estate, so check with your town council or MCST if you are unsure. For a block-wide or common-area mailbox bank, the MCST, managing agent or town council must approve the works first, and we help prepare that request before anything is scheduled."],
  match: ['Can you match the existing lock on my letterbox?', 'In most cases, yes. Send one straight-on photo of the mailbox front and we identify the cut-out, cam type and turning direction, then confirm in writing which model fits. If we confirm a model and it does not fit on site, you pay nothing, including no attendance fee.'],
  callout: ['Do you charge a call-out fee?', `No call-out fee and no attendance fee. Standard visits on our daily route carry no travel charge at all. The only additional charge is S$${P.urgentPerVisit} for urgent installation, a special trip outside our planned route, and that figure is in your written quote before we travel.`],
  diy: ['Can I change a letterbox lock myself?', `Often, yes: if the mailbox is open, you buy a lock with the right body length and cam, and you set the cam to the turning direction your mailbox needs. That last step is where most DIY attempts go wrong. If you prefer it done once and guaranteed, we supply and fit from S$${R.low} with a 1-year warranty and no fit, no fee.`],
  reviews: ['Where can I read your reviews?', `On Google (${SITE.ratings.google.value.toFixed(1)} from ${SITE.ratings.google.count} reviews) and on our Carousell seller profile (${SITE.ratings.carousell.value} from ${SITE.ratings.carousell.count} reviews, on Carousell since ${SITE.sinceYear}). Both are linked on this page.`],
  battery: ['Is there a letterbox lock that does not need a battery?', 'Yes, most of our range. The combination models P2, P3, P5, P6, P8 and P9, plus the keyed P1, have no battery at all. Only the digital touch-PIN models P4 and P7 use a replaceable coin battery, and they warn you before it runs low.'],
  howLong: ['How long does installation take?', 'Usually 15 to 30 minutes on site for a standard letterbox. Opening a locked box or correcting a misaligned door can add a little time. We test the lock with you, or send you a video if you are not at home.'],
  notHome: ['Do I need to be at home?', 'Not always. If the mailbox is open and the job is a straight replacement, we can fit it and send you the video and code instructions. For lost-key openings, an authorised person must be present so we can sight ID before opening.'],
};
const ALL_FAQ = ['cost', 'digitalVs', 'open24', 'lost', 'pay', 'warranty', 'when', 'approval', 'match', 'callout', 'diy', 'reviews'].map(k => FAQ[k]);

const crumbs = (...c) => [['Home', '/'], ...c];
const page = (o) => ({ lang: 'en', heroTheme: null, ...o });

/* ----------------------------------------------------------------- pages */
export function pagesEn() {
  const pages = [];

  /* HOME ------------------------------------------------------------- */
  pages.push(page({
    path: '/', alt: '/zh/', key: 'home', heroTheme: 'light', preload: '/assets/img/hero/lobby', htmlClass: 'snap',
    title: `Letterbox Lock Singapore | 24-Hour Replacement from S$${R.low} Installed`,
    desc: `Lost letterbox key or want a keyless lock? Digital, no-battery & keyed locks installed islandwide from S$${R.low}. Open 24 hours, pay after it works.`,
    h1: 'Letterbox Locks, Installed', faqs: ALL_FAQ, itemList: true, image: '/assets/img/brand/og-cover.jpg',
    blocks: [
      { type: 'panel', img: 'lobby', theme: 'light', h: 'Letterbox Locks, Installed', kicker: 'Singapore · Open 24 hours',
        sub: `Send one photo. We fit the right lock and send you a video. <b>You pay only after you see it working.</b>`,
        stats: [[`S$${R.low}`, 'from, installed'], ['24 h', 'every day'], ['1 yr', 'warranty'], [`${SITE.ratings.google.value.toFixed(1)}★`, `${SITE.ratings.google.count} Google reviews`]],
        ctas: [CTA.quote, CTA.order], assure: true },
      { type: 'panel', img: 'night', theme: 'dark', id: 'lost', h: 'Lost Key? Locked Out?', kicker: 'Day or night',
        sub: `Opened and replaced in one visit, from S$${lowLost} all-in. Urgent is a flat +S$${P.urgentPerVisit}, with no night rate.`,
        ctas: [CTA.urgent, { label: 'How lost-key opening works', href: '/lost-letterbox-key/', style: 'light' }] },
      { type: 'panel', img: 'digital', theme: 'dark', h: 'Digital Letterbox Lock', kicker: 'Touch PIN',
        sub: 'Quick in a dim corridor. 4 to 14-digit PIN with a low-battery warning.',
        stats: [['S$60', 'installed'], ['4–14', 'digit PIN'], ['2', 'models']],
        ctas: [{ label: 'Order digital', href: '/order/?model=P4', style: 'light', ev: 'order_digital' }, { label: 'Learn more', href: '/digital-letterbox-lock/', style: 'dark' }] },
      { type: 'panel', img: 'combination', theme: 'light', h: 'No Key. No Battery.', kicker: 'Combination',
        sub: 'Set your own code. Change the code, not the lock, next time someone moves out.',
        stats: [[`S$${R.low}`, 'installed'], ['7 of 9', 'battery-free'], ['10,000', 'codes on 4-digit']],
        ctas: [{ label: 'Order keyless', href: '/order/?model=P2', style: 'primary', ev: 'order_keyless' }, { label: 'Learn more', href: '/no-battery-letterbox-lock/', style: 'light' }] },
      { type: 'panel', img: 'mailroom', theme: 'dark', h: 'The Whole Block', kicker: 'BTO · MCST · Developers',
        sub: '5% off from 5 units, 10% off from 10. One visit, one invoice.',
        ctas: [CTA.group, { label: 'Bulk & MCST', href: '/group-letterbox-lock-replacement/', style: 'light' }] },
      { type: 'promise' },
      { type: 'steps', id: 'how', eyebrow: 'How it works', h: 'Five steps. You pay last.', p: 'Nothing is charged until you have seen the finished lock working and told us you’re happy.',
        items: [['Send a photo', 'Mailbox front plus your postal sector.'], ['Written price', 'Model, total and arrival window confirmed.'], ['Install + video', 'Fitted, aligned and tested in 15–30 min.'], ['You confirm', 'Not right? We fix it first.'], ['You pay', 'PayNow, cash or transfer. Never more than quoted.']] },
      { type: 'products', id: 'products', tone: 'soft', eyebrow: 'Locks & prices', h: 'Every price includes installation', p: '7 of the 9 models need no battery.', filters: true, ask: true },
      { type: 'reviews', id: 'reviews', eyebrow: 'Proof, not promises', h: `Trusted by Singapore residents since ${SITE.sinceYear}` },
      { type: 'gallery', tone: 'soft', eyebrow: 'Real jobs', h: 'Across the island', p: 'Completed installations, labelled with the job type and estate.' },
      { type: 'tiles', eyebrow: 'Find your answer', h: 'What do you need?', items: [
        { h: 'Lost key / locked out', p: 'Opened and replaced in one visit.', go: `From S$${lowLost}`, href: '/lost-letterbox-key/' },
        { h: 'Replace or go keyless', p: 'Moving in, tenant left, or tired of keys.', go: 'Find my lock', href: '/order/' },
        { h: 'Whole block or project', p: 'BTO neighbours, MCST, ID firm, developer.', go: '5% off from 5 units', href: '/group-letterbox-lock-replacement/', dark: true } ] },
      { type: 'extras', tone: 'soft', eyebrow: 'Transparent pricing', h: 'What it costs' },
      { type: 'faq', id: 'faq', eyebrow: 'FAQ', h: 'Letterbox lock questions, answered' },
      { type: 'areas', tone: 'soft', id: 'areas', eyebrow: 'Islandwide, 24 hours', h: 'Every MRT station, every postal code', p: 'All MRT and LRT lines covered. Landed homes away from a station too.' },
      bandOrder(),
    ],
  }));

  /* ORDER ------------------------------------------------------------ */
  pages.push(page({ path: '/order/', alt: '/zh/order/', key: 'order', heroTheme: null, htmlClass: 'is-order', noFooter: true, noMbar: true,
    title: 'Order a Letterbox Lock Online | Pay After Installation',
    desc: `Choose your letterbox lock, colour and timing. See the full estimate instantly and send it on WhatsApp. From S$${R.low} installed, pay only after it works.`,
    h1: 'Order your lock', crumbs: crumbs(['Order', '/order/']), blocks: [{ type: 'configurator' }] }));

  /* PRODUCTS --------------------------------------------------------- */
  pages.push(page({ path: '/products/', alt: '/zh/products/', key: 'products', itemList: true, service: 'Letterbox lock supply and installation',
    title: `All 9 Letterbox Locks Singapore | Prices from S$${R.low} Installed`,
    desc: `Compare all 9 letterbox locks: digital touch-PIN, battery-free combination and keyed. Every price includes installation, S$${R.low}–S$${R.high}, with a 1-year warranty.`,
    h1: 'All letterbox locks & prices', crumbs: crumbs(['Locks & prices', '/products/']), faqs: [FAQ.cost, FAQ.digitalVs, FAQ.battery, FAQ.match, FAQ.warranty],
    blocks: [
      { type: 'phead', lead: `Nine models, one price each, installation included. S$${R.low} to S$${R.high}. Not sure which fits? Send a photo and we confirm it in writing.`, ctas: [CTA.quote, CTA.orderDark] },
      { type: 'promise' },
      { type: 'products', filter: 'all', ask: true },
      { type: 'compare', tone: 'soft', eyebrow: 'Side by side', h: 'Compare all 9 models' },
      { type: 'extras', h: 'What the price includes' },
      { type: 'faq', tone: 'soft', h: 'Questions about our locks' },
      { type: 'related', links: [['Digital letterbox locks', '/digital-letterbox-lock/'], ['No-battery combination locks', '/no-battery-letterbox-lock/'], ['Full price list', '/letterbox-lock-price/'], ['Will it fit?', '/compatibility-guide/']] },
    ] }));

  /* DIGITAL ---------------------------------------------------------- */
  pages.push(page({ path: '/digital-letterbox-lock/', alt: '/zh/digital-letterbox-lock/', key: 'digital', heroTheme: 'dark', preload: '/assets/img/hero/digital', service: 'Digital letterbox lock installation',
    products: PRODUCTS.filter(p => p.cat === 'digital'),
    title: 'Digital Letterbox Lock Singapore | Touch-PIN from S$60 Installed',
    desc: 'Digital letterbox locks with a touch keypad for HDB and condo mailboxes. 4–14 digit PIN, low-battery warning, installed from S$60, 1-year warranty.',
    h1: 'Digital Letterbox Lock', crumbs: crumbs(['Locks & prices', '/products/'], ['Digital letterbox locks', '/digital-letterbox-lock/']),
    faqs: [FAQ.digitalVs, FAQ.battery, ['What happens when the battery runs low?', 'Both digital models give a low-battery warning well before the battery is flat, so you have time to replace the coin battery. If you would rather never think about batteries, choose one of our seven battery-free models.'], ['Will a digital lock fit my HDB letterbox?', 'P4 fits most HDB and condo letterbox doors. P7 is for narrow or short doors where a vertical keypad will not fit. Send a photo and we confirm which one your door takes before we travel.'], FAQ.cost],
    blocks: [
      { type: 'panel', img: 'digital', theme: 'dark', h: 'Digital Letterbox Lock', kicker: 'Letterbox digital lock · Touch PIN', short: true,
        sub: 'Also called a letterbox digital lock or digital mailbox lock. Tap a PIN, open the box. Installed from S$60.',
        stats: [['S$60', 'from, installed'], ['4–14', 'digit PIN'], ['1 yr', 'warranty']], ctas: [{ label: 'Order digital', href: '/order/?model=P4', style: 'light', ev: 'order_digital' }, { ...CTA.quote, style: 'wa' }] },
      { type: 'promise' },
      { type: 'products', filter: 'digital', eyebrow: '2 models', h: 'Choose your digital lock' },
      { type: 'split', tone: 'soft', h: 'P4 or P7?', img: 'digital', alt: 'Digital keypad lock on a mailbox door',
        html: '<p>The difference is geometry, not capability. <b>P4</b> is the standard vertical touch-PIN body and suits most HDB and condominium letterbox doors. <b>P7</b> is the horizontal layout, for narrow or short doors where a vertical keypad will not fit.</p><p>Send a photo and we tell you which one your door takes. If both fit, take P4: it is the more common body and spares are easier.</p>' },
      { type: 'prose', h: 'The honest case against digital', html: '<p>We sell and fit these, but we won’t pretend a battery is nothing. Seven of our nine models are fully mechanical, and for many residents one of those is the better long-term choice.</p><ul><li><b>Choose digital</b> if you want a keypad rather than dials: faster in a dim corridor, easier with wet hands, and a long PIN.</li><li><b>Choose mechanical</b> if you want to fit it and forget it. See <a href="/no-battery-letterbox-lock/">no-battery combination locks</a>.</li><li><b>Avoid digital</b> on fully exposed outdoor mailboxes in direct rain. A zinc-alloy mechanical model (P6 or P9) is better there.</li></ul>' },
      { type: 'faq', tone: 'soft', h: 'Digital letterbox lock FAQ' },
      { type: 'related', links: [['No-battery combination locks', '/no-battery-letterbox-lock/'], ['Digital vs combination guide', '/guides/digital-vs-combination-letterbox-lock/'], ['All 9 locks & prices', '/products/'], ['Will it fit?', '/compatibility-guide/']] },
      bandOrder('Go keypad. Installed this week.'),
    ] }));

  /* NO BATTERY ------------------------------------------------------- */
  pages.push(page({ path: '/no-battery-letterbox-lock/', alt: '/zh/no-battery-letterbox-lock/', key: 'nobattery', heroTheme: 'light', preload: '/assets/img/hero/combination', service: 'Keyless combination letterbox lock installation',
    products: PRODUCTS.filter(p => p.cat === 'combination'),
    title: `No-Battery Combination Letterbox Lock Singapore | Keyless from S$${R.low}`,
    desc: `Keyless letterbox locks with no battery: 3-digit and 4-digit combination locks for HDB, condo and outdoor mailboxes. Installed from S$${R.low} with a 1-year warranty.`,
    h1: 'No-Battery Combination Letterbox Lock', crumbs: crumbs(['Locks & prices', '/products/'], ['No-battery combination locks', '/no-battery-letterbox-lock/']),
    faqs: [FAQ.battery, ['What if I forget the code?', 'P3, P5, P6, P8 and P9 come with a code-recovery key, so a forgotten code is not a call-out. P2 is code-only, so write the code down somewhere safe.'], ['3-digit or 4-digit?', 'A 3-digit lock has 1,000 combinations and suits most indoor HDB and condo letterboxes. A 4-digit lock has 10,000 combinations; choose it if your block has had mail theft or tampering.'], FAQ.when, FAQ.cost],
    blocks: [
      { type: 'panel', img: 'combination', theme: 'light', short: true, h: 'No Key. No Battery.', kicker: 'Keyless combination letterbox lock',
        sub: 'Set your own code. Nothing to charge, nothing to lose.', stats: [[`S$${R.low}`, 'from, installed'], ['6', 'combination models'], ['10,000', 'codes on 4-digit']],
        ctas: [{ label: 'Order keyless', href: '/order/?model=P2', style: 'primary', ev: 'order_keyless' }, { ...CTA.quote }] },
      { type: 'promise' },
      { type: 'products', filter: 'combination', eyebrow: '6 models', h: 'Choose your combination lock' },
      { type: 'table', tone: 'soft', h: 'Which one is right for you?', head: ['You want…', 'Choose', 'From'], rows: [
        ['Lowest price, code only', '<a href="/products/p2-battery-free-combination/">P2 Battery-Free Combination</a>', `S$${PRODUCTS[1].price}`],
        ['A backup if the code is forgotten', '<a href="/products/p3-combination-backup-key/">P3 Combination + Backup Key</a>', `S$${PRODUCTS[2].price}`],
        ['Large, easy-grip dials', '<a href="/products/p5-ergonomic-combination-lock/">P5 Ergonomic Combination</a>', `S$${PRODUCTS[4].price}`],
        ['Outdoor / rain-exposed box', '<a href="/products/p6-zinc-alloy-combination-lock/">P6 Zinc Alloy Combination</a>', `S$${PRODUCTS[5].price}`],
        ['Maximum security indoors', '<a href="/products/p8-4-digit-high-security/">P8 4-Digit High Security</a>', `S$${PRODUCTS[7].price}`],
        ['Maximum security outdoors', '<a href="/products/p9-4-digit-zinc-alloy/">P9 4-Digit Zinc Alloy</a>', `S$${PRODUCTS[8].price}`]] },
      { type: 'faq', h: 'Combination lock FAQ' },
      { type: 'related', tone: 'soft', links: [['Digital letterbox locks', '/digital-letterbox-lock/'], ['Moving in? Change the code', '/moving-in-change-letterbox-lock/'], ['All 9 locks & prices', '/products/'], ['Will it fit?', '/compatibility-guide/']] },
      bandOrder('Fit it. Forget it.'),
    ] }));

  /* PRICE ------------------------------------------------------------ */
  pages.push(page({ path: '/letterbox-lock-price/', alt: '/zh/letterbox-lock-price/', key: 'price', service: 'Letterbox lock replacement',
    title: `Letterbox Lock Replacement Cost Singapore | S$${R.low}–S$${R.high} Installed`,
    desc: `How much does it cost to change a letterbox lock in Singapore? S$${R.low}–S$${R.high} installed, lost-key opening +S$${P.lostKeyPerUnit}, urgent +S$${P.urgentPerVisit}, no call-out fee. Full price list.`,
    h1: 'Letterbox lock replacement cost', crumbs: crumbs(['Price list', '/letterbox-lock-price/']), faqs: [FAQ.cost, FAQ.callout, FAQ.pay, ['Do you give bulk discounts?', `Yes: 5% off lock prices from 5 units and 10% off from 10 units. Orders of ${P.quoteFrom} units or more are priced by written quote after a survey.`], FAQ.diy],
    blocks: [
      { type: 'phead', lead: `One number per lock, installation included: <b>S$${R.low} to S$${R.high}</b>. The only extras are listed below, and every figure is in your written quote before we travel.`, ctas: [CTA.quote, CTA.orderDark] },
      { type: 'compare', eyebrow: 'Price list', h: 'Every model, installed' },
      { type: 'extras', tone: 'soft', h: 'Extras, only if they apply' },
      { type: 'table', h: 'Example totals', head: ['Job', 'How it adds up', 'Total'], rows: [
        ['Keyless upgrade, mailbox open', `P2 S$${PRODUCTS[1].price}`, `<b>S$${PRODUCTS[1].price}</b>`],
        ['Lost key, keyless lock', `P2 S$${PRODUCTS[1].price} + opening S$${P.lostKeyPerUnit}`, `<b>S$${PRODUCTS[1].price + P.lostKeyPerUnit}</b>`],
        ['Lost key at night, urgent', `P2 S$${PRODUCTS[1].price} + opening S$${P.lostKeyPerUnit} + urgent S$${P.urgentPerVisit}`, `<b>S$${PRODUCTS[1].price + P.lostKeyPerUnit + P.urgentPerVisit}</b>`],
        ['5 neighbours, P2 each', `5 × S$${PRODUCTS[1].price} − 5%`, `<b>S$${(5 * PRODUCTS[1].price * 0.95).toFixed(2).replace(/\.00$/, '')}</b>`]] },
      { type: 'table', tone: 'soft', h: 'Buy online, or have it installed?', us: 2, head: ['', 'Buy online, fit it yourself', 'Supplied & installed by us'], rows: [
        ['Price', 'About S$6–S$40 for the lock only', `From S$${R.low}, everything included`], ['Right size', 'You choose cam length and turning direction', 'We confirm the fit from your photo'],
        ['Locked mailbox', 'You still need someone to open it', `Opened and replaced in one visit (+S$${P.lostKeyPerUnit})`], ['If it doesn’t fit', 'Return, re-order, wait again', 'No fit, no fee'],
        ['Warranty', 'Seller warranty on the part only', '1 year on lock and installation'], ['Your time', 'Remove, fit, align, test', '15–30 minutes, plus a video']] },
      { type: 'faq', h: 'Price questions' },
      { type: 'related', tone: 'soft', links: [['All 9 locks', '/products/'], ['Lost letterbox key', '/lost-letterbox-key/'], ['Bulk & group buy', '/group-letterbox-lock-replacement/'], ['Order online', '/order/']] },
    ] }));

  /* SERVICE PAGES ---------------------------------------------------- */
  const svc = (o) => pages.push(page({ service: o.service || o.h1, ...o }));

  svc({ path: '/lost-letterbox-key/', alt: '/zh/lost-letterbox-key/', key: 'lost', heroTheme: 'dark', preload: '/assets/img/hero/night', service: 'Lost letterbox key opening and lock replacement',
    title: `Lost Letterbox Key Singapore | Opened & Replaced from S$${lowLost}, 24 Hours`,
    desc: `Lost your letterbox key? We open the locked mailbox and fit a new lock in one visit, from S$${lowLost} all-in. 24 hours, ID sighted not copied, pay after it works.`,
    h1: 'Lost letterbox key', crumbs: crumbs(['Lost letterbox key', '/lost-letterbox-key/']), faqs: [FAQ.lost, FAQ.open24, ['What ID do I need?', 'Anything that shows you are the resident, owner, tenant or authorised for that unit, such as NRIC or a tenancy agreement with matching address. We look at it on site; we never copy or photograph it.'], ['Can I just get a new key cut?', 'Without the original key there is nothing to copy, and anyone who found the lost key could still open the box. Replacing the lock, ideally with a keyless one, solves both problems.'], FAQ.pay],
    blocks: [
      { type: 'panel', img: 'night', theme: 'dark', short: true, h: 'Lost Letterbox Key?', kicker: '24 hours · every day',
        sub: `We open it and fit a new lock in one visit. From S$${lowLost} all-in. Urgent +S$${P.urgentPerVisit}, no night rate.`,
        stats: [[`S$${lowLost}`, 'from, all-in'], ['1', 'visit'], ['24 h', 'any day']], ctas: [CTA.urgent, CTA.call] },
      { type: 'promise' },
      { type: 'steps', h: 'How a lost-key job works', items: [['WhatsApp a photo', 'Mailbox door + postal sector.'], ['Written price', 'Before we travel, day or night.'], ['ID sighted', 'Resident, owner, tenant or authorised.'], ['Open + new lock', 'Usually keyless, so it can’t happen again.'], ['You pay', 'After it works. Never more than quoted.']] },
      { type: 'products', tone: 'soft', filter: 'all', eyebrow: 'Choose the replacement', h: 'Go keyless this time', p: 'Most lost-key customers switch to a code lock so it never happens again.', filters: true },
      { type: 'faq', h: 'Lost key FAQ' },
      { type: 'related', tone: 'soft', links: [['24-hour letterbox locksmith', '/24-hour-letterbox-locksmith/'], ['Broken key stuck in lock', '/broken-key-stuck-letterbox/'], ['Superglued letterbox lock', '/superglued-letterbox-lock/'], ['Price list', '/letterbox-lock-price/']] },
      bandOrder('Locked out of your letterbox? We’re up.'),
    ] });

  svc({ path: '/24-hour-letterbox-locksmith/', key: '24h', heroTheme: 'dark', preload: '/assets/img/hero/night', service: '24-hour letterbox locksmith',
    title: ' 24-Hour Letterbox Locksmith Singapore | Islandwide, No Night Rate'.trim(),
    desc: `24-hour letterbox lock service across Singapore. Lost keys, jammed locks and urgent replacements any hour, flat +S$${P.urgentPerVisit} urgent fee, no night rate, pay after it works.`,
    h1: '24-hour letterbox locksmith', crumbs: crumbs(['24-hour service', '/24-hour-letterbox-locksmith/']), faqs: [FAQ.open24, FAQ.lost, FAQ.callout, FAQ.pay],
    blocks: [
      { type: 'panel', img: 'night', theme: 'dark', short: true, h: '24 Hours. Every Day.', kicker: 'Islandwide letterbox locksmith', sub: `Public holidays included. Urgent is a flat +S$${P.urgentPerVisit}: no night rate, no emergency multiplier.`, ctas: [CTA.urgent, CTA.call] },
      { type: 'promise' },
      { type: 'split', h: 'Standard or urgent: your choice', img: 'night', alt: 'Night corridor with letterboxes', html: `<ul class="ticks"><li><b>Standard: free travel.</b> Your job joins the next route through your postal sector, usually within a day or two.</li><li><b>Urgent: +S$${P.urgentPerVisit}.</b> A special trip outside our planned route, at any hour, subject to availability.</li><li><b>Any hour.</b> Late-night and early-morning lost-key openings are routine for us.</li></ul>`, ctas: [CTA.urgent] },
      { type: 'areas', tone: 'soft', h: 'Islandwide coverage', p: 'Every MRT station, every postal code.' },
      { type: 'faq', h: '24-hour service FAQ' },
      { type: 'related', tone: 'soft', links: [['Lost letterbox key', '/lost-letterbox-key/'], ['Letterbox lock not turning', '/letterbox-lock-not-turning/'], ['Service areas', '/areas/'], ['Price list', '/letterbox-lock-price/']] },
    ] });

  svc({ path: '/letterbox-lock-replacement/', alt: '/zh/letterbox-lock-replacement/', key: 'replacement', heroTheme: 'light', preload: '/assets/img/hero/lobby', service: 'Letterbox lock replacement',
    title: `Letterbox Lock Replacement Singapore | From S$${R.low} Installed, 24 Hours`,
    desc: `Letterbox and mailbox lock replacement for HDB, BTO, condo and landed homes. Fit confirmed from your photo, installed from S$${R.low}, 1-year warranty, pay after it works.`,
    h1: 'Letterbox lock replacement', crumbs: crumbs(['Replacement', '/letterbox-lock-replacement/']), faqs: [FAQ.when, FAQ.match, FAQ.howLong, FAQ.notHome, FAQ.approval],
    blocks: [
      { type: 'panel', img: 'lobby', theme: 'light', short: true, h: 'Letterbox Lock Replacement', kicker: 'HDB · BTO · Condo · Landed', sub: 'Matched from one photo. Fitted in 15–30 minutes. Paid after the video.', stats: [[`S$${R.low}`, 'from, installed'], ['9', 'models'], ['1 yr', 'warranty']], ctas: [CTA.quote, CTA.order] },
      { type: 'promise' },
      { type: 'tiles', h: 'Why people replace their letterbox lock', cols: 'g4', items: [
        { h: 'Moved in', p: 'Previous owners or tenants may still have a key.', href: '/moving-in-change-letterbox-lock/', go: 'Checklist' },
        { h: 'Lost key', p: 'Opened and replaced in one visit.', href: '/lost-letterbox-key/', go: 'Lost key' },
        { h: 'Jammed or stiff', p: 'Sometimes a service fixes it.', href: '/letterbox-lock-not-turning/', go: 'Fix it' },
        { h: 'Tampered with', p: 'Upgrade to a 4-digit code.', href: '/superglued-letterbox-lock/', go: 'Vandalism' }] },
      { type: 'products', tone: 'soft', filter: 'all', eyebrow: 'Choose', h: 'Pick your replacement', filters: true, ask: true },
      { type: 'gallery', h: 'Recent replacements' },
      { type: 'faq', tone: 'soft', h: 'Replacement FAQ' },
      { type: 'related', links: [['Installation', '/letterbox-lock-installation/'], ['Repair or replace?', '/repair-or-replace/'], ['HDB letterbox lock', '/hdb-letterbox-lock/'], ['Condo mailbox lock', '/condo-mailbox-lock/']] },
      bandOrder(),
    ] });

  svc({ path: '/letterbox-lock-installation/', key: 'install', service: 'Letterbox and mailbox lock installation',
    title: `Letterbox & Mailbox Lock Installation Singapore | From S$${R.low}`,
    desc: `Professional letterbox lock installation: old lock removed, new lock fitted, aligned and tested, code set up with you. From S$${R.low} including the lock, 1-year warranty.`,
    h1: 'Letterbox & mailbox lock installation', crumbs: crumbs(['Installation', '/letterbox-lock-installation/']), faqs: [FAQ.howLong, FAQ.notHome, FAQ.diy, FAQ.warranty],
    blocks: [
      { type: 'phead', lead: 'Supply and installation in one price. We remove the old lock, fit and align the new one, set up your code or hand over keys, and test it in front of you or on video.', ctas: [CTA.quote, CTA.orderDark] },
      { type: 'promise' },
      { type: 'steps', h: 'What installation includes', items: [['Fit check', 'From your photo: cut-out, cam, direction.'], ['Remove', 'Old lock and cam taken out.'], ['Fit + align', 'New lock seated and cam indexed.'], ['Set up', 'Your code set, or keys handed over.'], ['Test + video', 'Opened and closed several times.']] },
      { type: 'extras', tone: 'soft', h: 'Price and extras' },
      { type: 'faq', h: 'Installation FAQ' },
      { type: 'related', tone: 'soft', links: [['How to change a letterbox lock', '/guides/how-to-change-letterbox-lock/'], ['Will it fit?', '/compatibility-guide/'], ['All locks & prices', '/products/'], ['Order online', '/order/']] },
    ] });

  const housing = (o) => svc({ heroTheme: 'light', preload: '/assets/img/hero/lobby', ...o });
  housing({ path: '/hdb-letterbox-lock/', key: 'hdb', service: 'HDB letterbox lock replacement',
    title: `HDB Letterbox Lock Replacement | Keyless & Digital from S$${R.low}`,
    desc: `HDB letterbox lock replacement and keyless upgrades across every town. Standard HDB fit confirmed from your photo, installed from S$${R.low}, 24 hours, 1-year warranty.`,
    h1: 'HDB letterbox lock', crumbs: crumbs(['HDB letterbox lock', '/hdb-letterbox-lock/']), faqs: [FAQ.approval, ['Does the town council or HDB change letterbox locks?', 'The lock on your own letterbox is yours to maintain, so residents normally arrange the replacement themselves. For block-wide mailbox works, the town council decides and we can help prepare the request.'], FAQ.when, FAQ.cost],
    blocks: [
      { type: 'panel', img: 'lobby', theme: 'light', short: true, h: 'HDB Letterbox Locks', kicker: 'Every HDB town', sub: 'Like-for-like keyed swap or a keyless upgrade. Matched to your letterbox from one photo.', stats: [[`S$${R.low}`, 'from, installed'], ['27', 'HDB towns'], ['24 h', 'service']], ctas: [CTA.quote, CTA.order] },
      { type: 'promise' },
      { type: 'products', tone: 'soft', filter: 'all', h: 'Popular for HDB letterboxes', filters: true },
      { type: 'gallery', h: 'HDB jobs' },
      { type: 'areas', tone: 'soft', h: 'Every HDB town' },
      { type: 'faq', h: 'HDB letterbox FAQ' },
      { type: 'related', tone: 'soft', links: [['BTO letterbox lock', '/bto-letterbox-lock/'], ['Moving into a resale flat', '/moving-in-change-letterbox-lock/'], ['Lost letterbox key', '/lost-letterbox-key/'], ['Price list', '/letterbox-lock-price/']] },
    ] });

  housing({ path: '/bto-letterbox-lock/', key: 'bto', service: 'BTO letterbox lock installation',
    title: 'BTO Letterbox Lock | Keyless Upgrade & Neighbour Group Buy',
    desc: `Just collected your BTO keys? Upgrade your letterbox to a keyless or digital lock from S$${R.low} installed. Group-buy with neighbours: 5% off from 5 units, 10% from 10.`,
    h1: 'BTO letterbox lock', crumbs: crumbs(['BTO letterbox lock', '/bto-letterbox-lock/']), faqs: [['Should I change the letterbox lock on a new BTO?', 'Many owners do, mainly to go keyless so the whole family can open it without spare keys. It is your choice; the lock supplied works fine.'], ['How does a BTO group buy work?', `Collect orders in your block chat, then send us the block and unit count. 5–9 units get 5% off lock prices, 10–19 get 10%, and ${P.quoteFrom}+ units get a written quote. We install them on one coordinated visit.`], FAQ.approval, FAQ.cost],
    blocks: [
      { type: 'panel', img: 'lobby', theme: 'light', short: true, h: 'New BTO? Go Keyless.', kicker: 'BTO letterbox lock', sub: 'Organise your block chat and save. 5% off from 5 units, 10% off from 10.', ctas: [CTA.group, CTA.order] },
      { type: 'promise' },
      { type: 'products', tone: 'soft', filter: 'all', h: 'Popular with new BTO owners', filters: true },
      { type: 'table', h: 'Group-buy pricing', head: ['Units', 'Discount', 'How'], rows: [['1–4', '—', 'Order online or WhatsApp'], ['5–9', '5% off lock prices', 'One visit, one invoice'], ['10–19', '10% off lock prices', 'One visit, one invoice'], [`${P.quoteFrom}+`, 'Written quote', 'After a quick survey']] },
      { type: 'faq', tone: 'soft', h: 'BTO FAQ' },
      { type: 'related', links: [['Bulk & group buy', '/group-letterbox-lock-replacement/'], ['HDB letterbox lock', '/hdb-letterbox-lock/'], ['No-battery locks', '/no-battery-letterbox-lock/'], ['Digital locks', '/digital-letterbox-lock/']] },
    ] });

  housing({ path: '/condo-mailbox-lock/', key: 'condo', heroTheme: 'dark', preload: '/assets/img/hero/mailroom', service: 'Condominium mailbox lock replacement',
    title: 'Condo Mailbox Lock Replacement Singapore | Residents & MCST',
    desc: `Condo mailbox lock replacement for residents and MCSTs. Matched to your mail room, installed from S$${R.low}, bulk pricing and approval paperwork for whole developments.`,
    h1: 'Condo & MCST mailbox lock', crumbs: crumbs(['Condo & MCST', '/condo-mailbox-lock/']), faqs: [FAQ.approval, ['Can you match every mailbox in our mail room?', 'Yes. Send a photo of one representative mailbox and the unit count. We confirm the model, supply matching locks and fit them in one coordinated visit.'], FAQ.match, FAQ.cost],
    blocks: [
      { type: 'panel', img: 'mailroom', theme: 'dark', short: true, h: 'Condo Mailbox Locks', kicker: 'Residents · MCST · Managing agents', sub: 'Single units or the whole mail room, matched and fitted in one visit.', ctas: [CTA.quote, CTA.group] },
      { type: 'promise' },
      { type: 'tiles', h: 'Two ways we help', cols: 'g2', items: [{ h: 'Residents', p: 'Replace or upgrade your own mailbox lock. No approval normally needed for a like-for-like fit.', href: '/order/', go: 'Order online' }, { h: 'MCST & managing agents', p: 'Per-unit scope for council approval, one visit, one invoice.', href: '/group-letterbox-lock-replacement/', go: 'Bulk & MCST', dark: true }] },
      { type: 'products', tone: 'soft', filter: 'all', h: 'Locks for condo mailboxes', filters: true },
      { type: 'faq', h: 'Condo FAQ' },
      { type: 'related', tone: 'soft', links: [['Bulk & MCST', '/group-letterbox-lock-replacement/'], ['Developers & ID firms', '/interior-designers-developers/'], ['Digital locks', '/digital-letterbox-lock/'], ['Price list', '/letterbox-lock-price/']] },
    ] });

  housing({ path: '/mailbox-lock-replacement/', key: 'landed', heroTheme: 'light', preload: '/assets/img/hero/combination', service: 'Landed and outdoor mailbox lock replacement',
    title: 'Landed & Outdoor Mailbox Lock Replacement Singapore',
    desc: 'Mailbox lock replacement for landed homes and outdoor mailboxes. Zinc-alloy combination locks, no battery, installed with a 1-year warranty.',
    h1: 'Landed & outdoor mailbox locks', crumbs: crumbs(['Landed & outdoor', '/mailbox-lock-replacement/']), faqs: [['Which lock is best for an outdoor mailbox?', 'A mechanical zinc-alloy combination lock: P6 (3-digit) or P9 (4-digit). They have no battery to fail in the rain. We don’t recommend digital keypads for mailboxes in direct rain.'], ['My mailbox is imported or unusual. Can you help?', 'Often, yes. Send a photo of the front and the inside of the door. If none of our nine models fits, we can source one and quote in writing.'], FAQ.match, FAQ.warranty],
    blocks: [
      { type: 'panel', img: 'combination', theme: 'light', short: true, h: 'Built for the Weather', kicker: 'Landed · gate-post · outdoor', sub: 'Zinc-alloy, battery-free locks for mailboxes that take the rain.', ctas: [CTA.quote, { label: 'Order P6', href: '/order/?model=P6', style: 'light' }] },
      { type: 'promise' },
      { type: 'products', tone: 'soft', filter: 'combination', h: 'Recommended for outdoor mailboxes' },
      { type: 'faq', h: 'Outdoor mailbox FAQ' },
      { type: 'related', tone: 'soft', links: [['No-battery locks', '/no-battery-letterbox-lock/'], ['Will it fit?', '/compatibility-guide/'], ['Custom or imported mailbox', '/products/'], ['Price list', '/letterbox-lock-price/']] },
    ] });

  svc({ path: '/group-letterbox-lock-replacement/', key: 'bulk', heroTheme: 'dark', preload: '/assets/img/hero/mailroom', service: 'Bulk letterbox lock replacement',
    title: 'Bulk Letterbox Lock Replacement | BTO Group Buy, MCST & Town Councils',
    desc: `Bulk letterbox lock replacement for BTO neighbours, MCSTs and town councils. 5% off from 5 units, 10% from 10. One visit, one invoice.`,
    h1: 'Bulk & group letterbox lock replacement', crumbs: crumbs(['Bulk & group buy', '/group-letterbox-lock-replacement/']), faqs: [['How is bulk pricing calculated?', `5% off lock prices for 5–9 units, 10% for 10–19 units. ${P.quoteFrom}+ units are priced by written quote after a survey. Extras such as lost-key openings are charged per unit as normal.`], FAQ.approval, ['Can you invoice the MCST or developer?', 'Yes. Bulk jobs get one invoice addressed to the MCST, managing agent, developer or ID firm.']],
    blocks: [
      { type: 'panel', img: 'mailroom', theme: 'dark', short: true, h: 'One Partner. The Whole Block.', kicker: 'BTO · MCST · Town councils', stats: [['5%', 'off from 5 units'], ['10%', 'off from 10 units'], [`${P.quoteFrom}+`, 'written quote']], ctas: [CTA.group, { label: 'Share with neighbours', href: '#share', style: 'light' }] },
      { type: 'promise' },
      { type: 'tiles', h: 'Who we work with', cols: 'g3', items: [
        { h: 'BTO neighbours', p: 'Group-buy after key collection. Share the link in your block chat.', href: '/bto-letterbox-lock/', go: 'BTO' },
        { h: 'MCSTs & managing agents', p: 'Per-unit scope your council can approve.', href: '/condo-mailbox-lock/', go: 'Condo' },
        { h: 'Developers & ID firms', p: 'Fitted to your handover date.', href: '/interior-designers-developers/', go: 'Trade', dark: true }] },
      { type: 'steps', tone: 'soft', h: 'How a bulk job runs', items: [['Send details', 'Estate, unit count, one photo.'], ['Survey / quote', 'Written quote and approval scope.'], ['Approval', 'We help prepare the request.'], ['One visit', 'All units fitted and tested.'], ['One invoice', 'After sign-off.']] },
      { type: 'prose', id: 'share', h: 'Organising your block?', html: '<p>Share this page in your block chat. Each neighbour can order online; tell us the block and we’ll group the visit and apply the discount.</p><p><button type="button" class="btn btn-primary" data-share data-ev="share_block">Share with my neighbours</button></p>' },
      { type: 'faq', tone: 'soft', h: 'Bulk FAQ' },
    ] });

  svc({ path: '/interior-designers-developers/', key: 'trade', service: 'Trade letterbox lock supply and installation',
    title: 'Letterbox Locks for Interior Designers, Contractors & Developers',
    desc: 'Letterbox lock supply and installation for ID firms, contractors and developers. Fitted to your handover date, matching locks for whole developments, one invoice.',
    h1: 'Interior designers, contractors & developers', crumbs: crumbs(['Trade & developers', '/interior-designers-developers/']), faqs: [['Can you work to our handover date?', 'Yes. Tell us the date and unit list; we schedule installation before handover and send a completion video per unit if needed.'], ['Do you supply locks only, without installation?', 'Our prices include installation, because that is how we guarantee the fit. For large projects, ask us about supply arrangements.']],
    blocks: [
      { type: 'phead', lead: 'Matching letterbox locks for renovations and new developments, fitted to your schedule and invoiced once.', ctas: [CTA.group, { label: 'Call us', href: `tel:${SITE.phone}`, style: 'outline' }] },
      { type: 'promise' },
      { type: 'tiles', h: 'Built for projects', cols: 'g3', items: [{ h: 'ID firms', p: 'Keyless upgrade as part of your handover package.', href: '/order/', go: 'Order' }, { h: 'Contractors', p: 'One visit for multiple units.', href: '/group-letterbox-lock-replacement/', go: 'Bulk' }, { h: 'Developers', p: 'Mailbox bank fit-out before TOP.', href: '/condo-mailbox-lock/', go: 'Mail rooms', dark: true }] },
      { type: 'products', tone: 'soft', filter: 'all', h: 'The range', filters: true },
      { type: 'faq', h: 'Trade FAQ' },
    ] });

  /* GUIDES & PROBLEMS ------------------------------------------------ */
  const guide = (o) => pages.push(page({ ogType: 'article', ...o }));

  guide({ path: '/compatibility-guide/', key: 'fit', title: 'Will It Fit? Letterbox Lock Compatibility Guide Singapore',
    desc: 'Check if a letterbox lock fits: body length, cam length and turning direction. Or send one photo and we confirm the fit in writing. No fit, no fee.',
    h1: 'Will it fit? Letterbox lock compatibility', crumbs: crumbs(['Will it fit?', '/compatibility-guide/']), faqs: [FAQ.match, FAQ.diy],
    blocks: [
      { type: 'phead', lead: 'Three things decide whether a letterbox lock fits. Check them yourself, or send one photo and we confirm it in writing.', ctas: [CTA.quote] },
      { type: 'prose', html: `<h2>1. Body length vs door thickness</h2><p>The lock body passes through the door and is held by a nut behind it. It must be long enough to clear the door plus any frame lip, but not so long that the cam hits the inside of the box.</p><h2>2. Cam length and shape</h2><p>The cam is the flat bar that swings behind the frame to hold the door shut. Online listings often quote sizes such as 16 mm, 20 mm or 30 mm. Measure from the centre of the lock hole to just past the frame edge. Too short and the door rattles open; too long and it won’t turn.</p><h2>3. Turning direction</h2><p>Some mailboxes lock clockwise, others anti-clockwise, depending on which side the frame is. The cam must be set to match. This is the most common DIY mistake. See <a href="/guides/clockwise-anticlockwise-letterbox-lock/">clockwise vs anti-clockwise</a>.</p><h2>The easy way</h2><p>Send one straight-on photo of the mailbox front, plus one of the inside of the door if it’s open. We identify all three and confirm the model in writing. If we confirm it and it doesn’t fit on site, you pay nothing.</p>` },
      { type: 'faq', tone: 'soft', h: 'Fit questions' },
      { type: 'related', links: [['Cam size: 16 mm vs 20 mm', '/guides/letterbox-lock-cam-size/'], ['Clockwise vs anti-clockwise', '/guides/clockwise-anticlockwise-letterbox-lock/'], ['How to change a letterbox lock', '/guides/how-to-change-letterbox-lock/'], ['All locks & prices', '/products/']] },
    ] });

  guide({ path: '/repair-or-replace/', key: 'repair', title: 'Repair or Replace Your Letterbox Lock? Singapore Guide',
    desc: `When a stiff or jammed letterbox lock can be repaired, and when replacement is cheaper and safer. Jammed lock service from S$${P.jammedFromPerUnit}, replacement from S$${R.low}.`,
    h1: 'Repair or replace your letterbox lock?', crumbs: crumbs(['Repair or replace?', '/repair-or-replace/']), faqs: [['Can a jammed letterbox lock be fixed without replacing it?', `Often, yes. A misaligned cam or a door that has dropped can be adjusted. We assess from your photo and quote in writing, from S$${P.jammedFromPerUnit}.`]],
    blocks: [
      { type: 'phead', lead: 'Not every stiff lock needs replacing. Here’s how we decide, and we always tell you the cheaper option.', ctas: [CTA.quote] },
      { type: 'table', h: 'Quick guide', head: ['Symptom', 'Usually', 'Why'], rows: [['Key turns but door won’t open', 'Repair', 'Cam loose or misaligned'], ['Key hard to turn', 'Repair or replace', 'Worn lock or door dropped'], ['Key snapped inside', 'Replace', 'See <a href="/broken-key-stuck-letterbox/">broken key</a>'], ['Glue or damage', 'Replace', 'See <a href="/superglued-letterbox-lock/">superglued lock</a>'], ['Key lost / ex-tenant has a key', 'Replace', 'Security'], ['Lock spins freely', 'Replace', 'Internal failure']] },
      { type: 'faq', tone: 'soft', h: 'FAQ' },
      { type: 'related', links: [['Letterbox lock not turning', '/letterbox-lock-not-turning/'], ['Replacement', '/letterbox-lock-replacement/'], ['Price list', '/letterbox-lock-price/']] },
    ] });

  guide({ path: '/superglued-letterbox-lock/', key: 'glue', service: 'Vandalised letterbox lock replacement', title: 'Superglued or Vandalised Letterbox Lock Singapore | Removed & Replaced',
    desc: 'Letterbox lock superglued or tampered with? What to do first, and how we remove the damaged lock and fit a new one, often upgraded to a 4-digit code. 24 hours.',
    h1: 'Superglued or vandalised letterbox lock', crumbs: crumbs(['Problems & fixes', '/guides/'], ['Superglued lock', '/superglued-letterbox-lock/']), faqs: [['Should I try to dissolve the glue myself?', 'We don’t recommend it. Solvents and picks can push glue deeper and damage the door finish. Take photos first, then let us remove the lock.'], ['Should I make a police report?', 'If you suspect deliberate vandalism or harassment, you may wish to report it to the police. Take photos before anything is removed.'], FAQ.lost],
    blocks: [
      { type: 'phead', lead: 'Glue in the keyhole is a replacement job, not a repair. Here’s what to do first.', ctas: [CTA.urgent, { ...CTA.call, style: 'outline' }] },
      { type: 'prose', html: `<ol><li><b>Don’t force a key in.</b> It can snap and make the job harder.</li><li><b>Take clear photos</b> of the lock and door before anything is touched.</li><li><b>Consider a police report</b> if you suspect deliberate vandalism or harassment.</li><li><b>WhatsApp us a photo.</b> We quote in writing, remove the damaged lock and fit a new one in one visit.</li></ol><p>If it has happened before, upgrade to <a href="/products/p8-4-digit-high-security/">P8 4-Digit High Security</a>: a code lock has no keyhole to glue.</p>` },
      { type: 'faq', tone: 'soft', h: 'FAQ' },
      { type: 'related', links: [['Lost letterbox key', '/lost-letterbox-key/'], ['Broken key stuck', '/broken-key-stuck-letterbox/'], ['No-battery code locks', '/no-battery-letterbox-lock/']] },
    ] });

  guide({ path: '/broken-key-stuck-letterbox/', key: 'brokenkey', service: 'Broken letterbox key extraction and lock replacement', title: 'Broken Key Stuck in Letterbox Lock | Singapore 24 Hours',
    desc: 'Key snapped inside your letterbox lock? Why we usually replace rather than extract, what it costs, and how to stop it happening again. Pay after it works.',
    h1: 'Broken key stuck in letterbox lock', crumbs: crumbs(['Problems & fixes', '/guides/'], ['Broken key', '/broken-key-stuck-letterbox/']), faqs: [['Can you just pull the broken piece out?', 'Sometimes, but the lock that snapped a key is usually worn, and it will happen again. Replacing it costs little more and comes with a 1-year warranty.'], FAQ.lost],
    blocks: [
      { type: 'phead', lead: 'A key snaps because the lock or key is worn. Extracting it fixes today; replacing it fixes the cause.', ctas: [CTA.urgent] },
      { type: 'prose', html: `<h2>What to do</h2><ul><li>Stop turning. Pushing the stub further in makes extraction harder.</li><li>If the door is locked, it counts as a lost-key opening (+S$${P.lostKeyPerUnit}).</li><li>WhatsApp a photo and we quote in writing.</li></ul><h2>Stop it happening again</h2><p>Go keyless. A <a href="/no-battery-letterbox-lock/">battery-free combination lock</a> has no key to snap or lose.</p>` },
      { type: 'faq', tone: 'soft', h: 'FAQ' },
      { type: 'related', links: [['Lost letterbox key', '/lost-letterbox-key/'], ['Repair or replace?', '/repair-or-replace/'], ['Price list', '/letterbox-lock-price/']] },
    ] });

  guide({ path: '/letterbox-lock-not-turning/', key: 'stiff', title: 'Letterbox Lock Not Turning or Stiff? Causes & Fixes',
    desc: `Letterbox key won’t turn, or the code lock won’t open? Common causes, safe fixes to try, and when to call us. Jammed lock service from S$${P.jammedFromPerUnit}.`,
    h1: 'Letterbox lock not turning', crumbs: crumbs(['Problems & fixes', '/guides/'], ['Lock not turning', '/letterbox-lock-not-turning/']), faqs: [['Should I use oil?', 'Use a dry lubricant made for locks, not cooking or general-purpose oil, which attracts dust and makes things worse over time.']],
    blocks: [
      { type: 'phead', lead: 'Most stiff letterbox locks come down to four causes. Try the safe checks first.', ctas: [CTA.quote] },
      { type: 'table', h: 'Causes and fixes', head: ['Cause', 'Try this', 'If it doesn’t work'], rows: [['Door has dropped', 'Lift the door slightly while turning', 'Cam adjustment'], ['Dust or corrosion', 'Dry lock lubricant', 'Service or replace'], ['Worn key', 'Try the spare key', 'Replace the lock'], ['Code lock dials stiff', 'Rotate each dial fully a few times', 'Replace the lock']] },
      { type: 'faq', tone: 'soft', h: 'FAQ' },
      { type: 'related', links: [['Repair or replace?', '/repair-or-replace/'], ['Broken key stuck', '/broken-key-stuck-letterbox/'], ['24-hour service', '/24-hour-letterbox-locksmith/']] },
    ] });

  guide({ path: '/moving-in-change-letterbox-lock/', key: 'movein', title: 'Moving In? Change Your Letterbox Lock | Resale & Rental Checklist',
    desc: `Moving into a resale flat or rental? Previous occupants may still have a letterbox key. Handover checklist, and keyless locks installed from S$${R.low}.`,
    h1: 'Moving in? Change your letterbox lock', crumbs: crumbs(['Problems & fixes', '/guides/'], ['Moving in', '/moving-in-change-letterbox-lock/']), faqs: [FAQ.when, FAQ.notHome],
    blocks: [
      { type: 'phead', lead: 'You don’t know how many copies of the old key exist. A new lock on handover day closes that gap for good.', ctas: [CTA.quote, CTA.orderDark] },
      { type: 'prose', html: '<h2>Handover-day checklist</h2><ul class="ticks"><li>Ask how many letterbox keys exist, and collect them all.</li><li>Check the letterbox opens and closes smoothly.</li><li>Change the lock, or switch to a code lock and set your own code.</li><li>Landlords: choose a code lock and change the code between tenants instead of the lock.</li></ul>' },
      { type: 'products', tone: 'soft', filter: 'combination', h: 'Code locks: change the code, not the lock' },
      { type: 'faq', h: 'FAQ' },
    ] });

  guide({ path: '/guides/how-to-change-letterbox-lock/', key: 'howto', title: 'How to Change a Letterbox Lock (Step by Step, Singapore)',
    desc: 'Change a letterbox lock yourself, step by step: tools, removing the old lock, setting the cam direction and testing. Plus when to get it installed.',
    h1: 'How to change a letterbox lock', crumbs: crumbs(['Guides', '/guides/'], ['How to change a letterbox lock', '/guides/how-to-change-letterbox-lock/']), faqs: [FAQ.diy],
    blocks: [
      { type: 'phead', lead: 'If the mailbox is open and you have the right lock, it’s a 20-minute job. Here’s how.' },
      { type: 'prose', html: `<h2>You need</h2><ul><li>A replacement lock with the right body length and cam (see <a href="/compatibility-guide/">will it fit?</a>)</li><li>An adjustable spanner or pliers for the nut</li><li>A screwdriver for the cam screw</li></ul><h2>Steps</h2><ol><li><b>Open the mailbox</b> and look at the back of the lock.</li><li><b>Remove the cam</b>: undo the screw or nut holding the flat bar.</li><li><b>Remove the nut</b> behind the door and slide the old lock out the front.</li><li><b>Fit the new lock</b> from the front and tighten the nut behind.</li><li><b>Set the cam direction</b> so it swings behind the frame when locked. This is where most DIY attempts go wrong.</li><li><b>Test</b> several times with the door shut before you rely on it.</li></ol><div class="note">Locked out, unsure of the cam direction, or want a warranty? We supply and fit from S$${R.low}, with no fit, no fee.</div>` },
      { type: 'related', tone: 'soft', links: [['Will it fit?', '/compatibility-guide/'], ['Clockwise vs anti-clockwise', '/guides/clockwise-anticlockwise-letterbox-lock/'], ['Order installed', '/order/']] },
    ] });

  guide({ path: '/guides/digital-vs-combination-letterbox-lock/', key: 'dvc', title: 'Digital vs Combination Letterbox Lock: Which Is Better?',
    desc: 'Digital touch-PIN or mechanical combination letterbox lock? Compare battery, speed, security, weather and price to choose the right lock for your mailbox.',
    h1: 'Digital vs combination letterbox lock', crumbs: crumbs(['Guides', '/guides/'], ['Digital vs combination', '/guides/digital-vs-combination-letterbox-lock/']), faqs: [FAQ.digitalVs, FAQ.battery],
    blocks: [
      { type: 'phead', lead: 'Both are keyless. The difference is battery, speed and where your mailbox is.' },
      { type: 'table', h: 'Side by side', head: ['', 'Digital (touch PIN)', 'Combination (dials)'], rows: [['Battery', 'Coin battery, with warning', 'None'], ['Speed', 'Fast, works in dim light', 'Turn each dial'], ['Code length', 'P4: 4–14 digits', '3 or 4 digits'], ['Outdoor / rain', 'Not recommended', 'Zinc-alloy models suit'], ['From', 'S$60', `S$${R.low}`]] },
      { type: 'related', tone: 'soft', links: [['Digital letterbox locks', '/digital-letterbox-lock/'], ['No-battery combination locks', '/no-battery-letterbox-lock/'], ['Help me choose', '/order/']] },
    ] });

  guide({ path: '/guides/letterbox-lock-cam-size/', key: 'cam', title: 'Letterbox Lock Cam Size: 16 mm vs 20 mm and How to Measure',
    desc: 'What the cam on a letterbox lock does, what sizes like 16 mm and 20 mm mean in listings, and how to measure yours, or let us confirm it from a photo.',
    h1: 'Letterbox lock cam size: how to measure', crumbs: crumbs(['Guides', '/guides/'], ['Cam size', '/guides/letterbox-lock-cam-size/']), faqs: [FAQ.match],
    blocks: [
      { type: 'phead', lead: 'Online listings quote sizes such as 16 mm, 20 mm or 30 mm, but sellers measure different things. Here’s what to check.' },
      { type: 'prose', html: '<h2>Two numbers people confuse</h2><ul><li><b>Body length</b>: how far the lock barrel passes through the door. It must suit the door thickness.</li><li><b>Cam length</b>: how far the flat bar reaches behind the frame. It must overlap the frame enough to hold the door.</li></ul><p>Ask the seller which one their “16 mm” or “20 mm” refers to before you buy.</p><h2>How to measure</h2><ol><li>Open the mailbox.</li><li>Measure door thickness at the lock hole.</li><li>Measure from the centre of the lock hole to just past the frame edge it locks against.</li></ol><div class="note">Not sure? Send a photo of the front and inside of the door. We confirm the fit in writing before we travel.</div>' },
      { type: 'related', tone: 'soft', links: [['Will it fit?', '/compatibility-guide/'], ['Clockwise vs anti-clockwise', '/guides/clockwise-anticlockwise-letterbox-lock/'], ['How to change a letterbox lock', '/guides/how-to-change-letterbox-lock/']] },
    ] });

  guide({ path: '/guides/clockwise-anticlockwise-letterbox-lock/', key: 'cw', title: 'Clockwise or Anti-Clockwise Letterbox Lock? How to Tell',
    desc: 'Letterbox locks are sold as clockwise or anti-clockwise. How to tell which your mailbox needs, and how the cam is set so it locks the right way.',
    h1: 'Clockwise or anti-clockwise letterbox lock?', crumbs: crumbs(['Guides', '/guides/'], ['Clockwise vs anti-clockwise', '/guides/clockwise-anticlockwise-letterbox-lock/']), faqs: [FAQ.match],
    blocks: [
      { type: 'phead', lead: 'The direction depends on which side of the lock the frame is. Get it wrong and the lock turns, but the door stays open.' },
      { type: 'prose', html: '<h2>How to tell</h2><ol><li>Face the mailbox door.</li><li>Find the frame edge the cam needs to swing behind, usually the side nearest the lock.</li><li>Imagine turning the key to lock: the cam must swing towards that edge. If that is a clockwise turn, you need a clockwise-locking setup.</li></ol><p>Many locks let the cam be set either way. Check before buying, or let us set it on site.</p>' },
      { type: 'related', tone: 'soft', links: [['Will it fit?', '/compatibility-guide/'], ['Cam size', '/guides/letterbox-lock-cam-size/'], ['Order installed', '/order/']] },
    ] });

  /* HUBS ------------------------------------------------------------- */
  pages.push(page({ path: '/guides/', key: 'guides', title: 'Letterbox Lock Problems & Guides | Singapore',
    desc: 'Fix common letterbox lock problems: lost key, broken key, superglue, stiff lock, and how to choose and fit the right lock.',
    h1: 'Problems, fixes & guides', crumbs: crumbs(['Guides', '/guides/']),
    blocks: [
      { type: 'phead', lead: 'Quick answers to the problems we see most, written by people who fit letterbox locks every day.' },
      { type: 'tiles', h: 'Problems', cols: 'g3', items: [
        { h: 'Lost key', p: 'Opened and replaced in one visit.', href: '/lost-letterbox-key/', go: 'Read' }, { h: 'Broken key stuck', p: 'Extract or replace?', href: '/broken-key-stuck-letterbox/', go: 'Read' },
        { h: 'Superglued lock', p: 'What to do first.', href: '/superglued-letterbox-lock/', go: 'Read' }, { h: 'Lock not turning', p: 'Four causes, safe fixes.', href: '/letterbox-lock-not-turning/', go: 'Read' },
        { h: 'Moving in', p: 'Handover checklist.', href: '/moving-in-change-letterbox-lock/', go: 'Read' }, { h: 'Repair or replace?', p: 'The cheaper option first.', href: '/repair-or-replace/', go: 'Read' }] },
      { type: 'tiles', tone: 'soft', h: 'Guides', cols: 'g3', items: [
        { h: 'How to change a letterbox lock', p: 'Step by step.', href: '/guides/how-to-change-letterbox-lock/', go: 'Read' }, { h: 'Digital vs combination', p: 'Which is better?', href: '/guides/digital-vs-combination-letterbox-lock/', go: 'Read' },
        { h: 'Will it fit?', p: 'Compatibility guide.', href: '/compatibility-guide/', go: 'Read' }, { h: 'Cam size', p: '16 mm vs 20 mm.', href: '/guides/letterbox-lock-cam-size/', go: 'Read' },
        { h: 'Clockwise or anti-clockwise?', p: 'How to tell.', href: '/guides/clockwise-anticlockwise-letterbox-lock/', go: 'Read' }] },
    ] }));

  pages.push(page({ path: '/areas/', key: 'areas', service: 'Letterbox lock replacement', title: 'Letterbox Lock Service Areas Singapore | Every HDB Town, 24 Hours',
    desc: 'Letterbox lock replacement across all of Singapore: every HDB town, condo and landed estate, every MRT and LRT station. Check your station and get a next-run window.',
    h1: 'Service areas', crumbs: crumbs(['Service areas', '/areas/']),
    blocks: [
      { type: 'phead', lead: 'We cover all of Singapore, 24 hours a day. Send your postal sector and we tell you the next route passing it.', ctas: [CTA.quote] },
      { type: 'areas', h: 'Find your station or town' },
      { type: 'gallery', tone: 'soft', h: 'Recent jobs by estate' },
    ] }));

  /* COMPANY & LEGAL -------------------------------------------------- */
  pages.push(page({ path: '/about/', key: 'about', title: 'About Us | Singapore’s Letterbox Lock Specialist',
    desc: `Letterbox locks are all we do. On Carousell since ${SITE.sinceYear}, open 24 hours, pay after you see it working. How we work and why residents choose us.`,
    h1: 'Letterbox locks are all we do', crumbs: crumbs(['About us', '/about/']), faqs: [FAQ.reviews, FAQ.pay],
    blocks: [
      { type: 'phead', lead: `A specialist, not a general locksmith. Serving Singapore residents on Carousell since ${SITE.sinceYear}.` },
      { type: 'tiles', h: 'How we work', cols: 'g2', items: [
        { h: 'Letterbox locks only', p: 'No door, gate, car or safe work, so we carry the right parts and finish most jobs on the first visit.', href: '/products/' },
        { h: 'Fit confirmed from a photo', p: 'Cut-out, cam and direction checked before we travel.', href: '/compatibility-guide/' },
        { h: 'Route-planned visits', p: 'Jobs grouped by area, so you get a confirmed window.', href: '/areas/' },
        { h: 'Authorised access only', p: 'ID sighted before any opening, never copied.', href: '/lost-letterbox-key/' }] },
      { type: 'promise' },
      { type: 'reviews', tone: 'soft', h: 'What customers say' },
      { type: 'faq', h: 'FAQ' },
    ] }));

  const legal = (o) => pages.push(page({ ...o, crumbs: crumbs([o.h1, o.path]), blocks: [{ type: 'phead', lead: o.lead }, { type: 'prose', html: o.html }] }));
  legal({ path: '/warranty/', key: 'warranty', title: '1-Year Warranty | Letterbox Lock Singapore', desc: 'Every letterbox lock we supply and install carries a 1-year warranty on the lock and installation, with no call-out fee for warranty visits.', h1: 'Warranty', lead: '1 year on the lock and our installation.',
    html: `<h2>What’s covered</h2><p>Every lock we supply and install is covered for ${P.warrantyMonths} months from installation, for failure under normal use, covering both the lock and our workmanship.</p><h2>What we do</h2><p>We come back and fix or replace it at no charge, with no call-out fee.</p><h2>What’s not covered</h2><ul><li>Damage from vandalism, force, accidents or misuse</li><li>Coin batteries in digital locks (replaceable consumables)</li><li>Forgotten codes on code-only models</li><li>Locks not supplied by us</li></ul><h2>How to claim</h2><p>Message us on the same WhatsApp thread as your job. That thread is your proof of purchase.</p>` });
  legal({ path: '/terms/', key: 'terms', title: 'Terms of Service | Letterbox Lock Singapore', desc: 'Terms for letterbox lock supply and installation: written quotes, payment after confirmation, no fit no fee, warranty and authorised access.', h1: 'Terms of service', lead: 'Plain-English terms for every job.',
    html: `<h2>Quotes</h2><p>Website prices and estimates are indicative. The written quote we send on WhatsApp is the price that applies.</p><h2>Payment</h2><p>You pay after the job is done and you have confirmed it, by PayNow, cash or bank transfer. No deposit is taken.</p><h2>No fit, no fee</h2><p>If we confirm a model from your photo and it does not fit on site, you pay nothing, including no attendance fee.</p><h2>Authorised access</h2><p>We open a locked mailbox only for the resident, owner, tenant or an authorised person, after sighting proof on site. We may decline any job where authority is unclear.</p><h2>Common property</h2><p>Block-wide or common-area works require approval from the MCST, managing agent or town council before scheduling.</p><h2>Warranty</h2><p>See our <a href="/warranty/">warranty</a>.</p>` });
  legal({ path: '/cancellation/', key: 'cancel', title: 'Cancellation | Letterbox Lock Singapore', desc: 'How to cancel or reschedule a letterbox lock job. No deposit is taken, so there is nothing to refund.', h1: 'Cancellation', lead: 'No deposit means nothing to refund.',
    html: '<p>Because you pay only after the job is done and confirmed, there is no deposit to refund. To cancel or reschedule, message us on WhatsApp or call, ideally before we set off, so we can offer your slot to someone else.</p>' });
  legal({ path: '/privacy-policy/', key: 'privacy', title: 'Privacy Policy (PDPA) | Letterbox Lock Singapore', desc: 'How we collect, use and protect personal data under Singapore’s PDPA: WhatsApp messages, photos, addresses and ID sighting.', h1: 'Privacy policy', lead: 'We collect only what we need to do the job.',
    html: `<h2>What we collect</h2><ul><li>Your name and phone number, when you contact us</li><li>Photos of your mailbox</li><li>Your address, given inside the chat</li></ul><h2>ID</h2><p>For lost-key openings we look at ID on site to confirm authority. We never copy or photograph it.</p><h2>The website</h2><p>The order form puts only your lock choice, quantity, mailbox condition, 2-digit postal sector and estimate into the WhatsApp link. Your block, unit and full postal code are never placed in a link. Your order list is saved only on your own device (browser storage) and holds no personal data. If analytics is enabled, it records anonymous page and button events.</p><h2>Use and retention</h2><p>We use your details only to quote, schedule, do the job and honour the warranty, and keep them for as long as needed for that purpose. We do not sell or share them for marketing.</p><h2>Your rights</h2><p>Message us on WhatsApp or call ${SITE.phoneDisplay} to access, correct or delete your data, or to withdraw consent.</p>` });

  return pages;
}

/* --------------------------------------------------------- product pages */
export function productPageEn(p) {
  const d = p.en;
  return page({ path: `/products/${p.slug}/`, alt: `/zh/products/${p.slug}/`, key: 'prod-' + p.id, heroTheme: null, products: [p], ogType: 'product',
    title: `${p.id} ${d.name} | Letterbox Lock S$${p.price} Installed`,
    desc: `${d.short} S$${p.price} including installation, ${p.power === 'none' ? 'no battery' : 'coin battery'}, 1-year warranty. Best for: ${d.best}`.slice(0, 158),
    h1: `${p.id} ${d.name}`, crumbs: crumbs(['Locks & prices', '/products/'], [d.name, `/products/${p.slug}/`]), image: `/assets/img/gallery/${p.img}`,
    faqs: [FAQ.match, FAQ.pay, FAQ.warranty],
    blocks: [{ type: 'productHero', p }, { type: 'promise' }, { type: 'productBody', p }, { type: 'faq', tone: 'soft', h: 'Before you order' },
      { type: 'related', links: [['All 9 locks & prices', '/products/'], [p.cat === 'digital' ? 'Digital letterbox locks' : 'No-battery combination locks', p.cat === 'digital' ? '/digital-letterbox-lock/' : '/no-battery-letterbox-lock/'], ['Will it fit?', '/compatibility-guide/'], ['Price list', '/letterbox-lock-price/']] }] });
}

export function townPageEn(town, jobs) {
  return page({ path: `/letterbox-lock-${town.slug}/`, key: 'town-' + town.slug, service: `Letterbox lock replacement in ${town.en}`, areaServed: town.en,
    title: `Letterbox Lock ${town.en} | Installed from S$${R.low}, 24 Hours`,
    desc: `Letterbox lock replacement in ${town.en}: ${jobs.length} recent local jobs, keyless and digital locks installed from S$${R.low}, 24 hours, pay after it works.`,
    h1: `Letterbox lock replacement in ${town.en}`, crumbs: crumbs(['Service areas', '/areas/'], [town.en, `/letterbox-lock-${town.slug}/`]), faqs: [FAQ.cost, FAQ.approval, FAQ.open24],
    blocks: [{ type: 'phead', lead: `${jobs.length} completed jobs in ${town.en}. Send your postal sector and we give you the next route window.`, ctas: [{ ...CTA.quote, waSuffix: ` (${town.en})` }, CTA.orderDark] },
      { type: 'gallery', town: town.en, h: `Recent jobs in ${town.en}` }, { type: 'products', tone: 'soft', filter: 'all', h: 'Locks & prices', filters: true }, { type: 'faq', h: 'FAQ' },
      { type: 'related', links: [['All service areas', '/areas/'], ['HDB letterbox lock', '/hdb-letterbox-lock/'], ['Lost letterbox key', '/lost-letterbox-key/']] }] });
}
