// All English inner pages. Content is based on the live letterboxlock.sg pages,
// with prices, hours and model names unified to src/data/site.json.
import { html, raw, icon } from '../lib/html.mjs';
import * as C from '../lib/components.mjs';
import { breadcrumbSchema, faqSchema, webPageSchema } from '../lib/layout.mjs';

const S = (id, eyebrow, h2, inner, { white = false, dark = false, intro = '' } = {}) => html`
<section class="section${white ? ' section-white' : ''}${dark ? ' section-dark' : ''}"${id ? raw(` id="${id}"`) : ''}><div class="wrap">
  ${eyebrow ? html`<p class="eyebrow">${eyebrow}</p>` : ''}${h2 ? html`<h2>${h2}</h2>` : ''}${intro ? html`<p class="section-intro">${intro}</p>` : ''}
  ${inner}
</div></section>`;
const prose = s => html`<div class="prose">${raw(s)}</div>`;
const cards = items => html`<div class="info-grid">${items.map(([h, p, ic]) => html`<div class="info-card">${ic ? icon(ic) : ''}<h3>${h}</h3>${raw(`<p>${p}</p>`)}</div>`)}</div>`;
const twoCol = (a, b) => html`<div class="two-col"><div class="panel">${raw(a)}</div><div class="panel">${raw(b)}</div></div>`;
const legal = s => html`<section class="section section-white"><div class="wrap legal">${raw(s)}</div></section>`;

const REL = {
  price: ['letterbox-lock-price/', 'Letterbox lock price', 'Every charge, on one page'],
  digital: ['digital-letterbox-lock/', 'Digital letterbox lock', 'Touch-PIN keypad models from S$60'],
  nobat: ['no-battery-letterbox-lock/', 'No-battery combination lock', 'Fit-and-forget mechanical code locks'],
  hdb: ['hdb-letterbox-lock/', 'HDB letterbox lock', 'Standard HDB replacement from S$50'],
  bto: ['bto-letterbox-lock/', 'BTO letterbox lock', 'Change it after key collection'],
  condo: ['condo-mailbox-lock/', 'Condo mailbox lock', 'Single units and MCST mail rooms'],
  lost: ['lost-letterbox-key/', 'Lost letterbox key', 'Opened and replaced in one visit'],
  fit: ['compatibility-guide/', 'Will it fit?', 'The three photos we need'],
  repair: ['repair-or-replace/', 'Repair or replace?', 'An honest guide'],
  h24: ['24-hour-letterbox-locksmith/', '24-hour letterbox locksmith', 'Flat +S$10 urgent, any hour'],
  landed: ['mailbox-lock-replacement/', 'Landed & outdoor mailbox lock', 'Weather-rated zinc-alloy models'],
  bulk: ['group-letterbox-lock-replacement/', 'Bulk letterbox lock replacement', '5–10% off for blocks'],
  trade: ['interior-designers-developers/', 'Interior designers & developers', 'One-stop project supply + install'],
  replace: ['letterbox-lock-replacement/', 'Letterbox lock replacement', '15–30 minutes on site'],
  install: ['letterbox-lock-installation/', 'Letterbox lock installation', 'New mailboxes and upgrades'],
  products: ['products/', 'All 9 letterbox locks', 'Prices, specs and which to choose'],
};
const rel = (...k) => k.map(x => REL[x]);

export const PAGES = [
/* ------------------------------------------------------------------ PRODUCTS */
{ path: 'products/', crumb: 'All 9 letterbox locks', eyebrow: 'Products & specifications',
  title: 'All 9 Letterbox Locks Singapore | Prices & Specs, from S$50',
  description: 'Every letterbox lock we supply and install in Singapore — keyed, battery-free combination and digital touch-PIN — with honest pros, cons and specs. From S$50 installed.',
  h1: 'All 9 letterbox locks — prices, specifications & which to choose',
  lead: 'Every model we fit, with honest advantages and limitations. Each price includes supply and standard installation on a compatible, accessible mailbox.',
  faq: ['digital-vs', 'battery', 'match', 'cost'], related: rel('price', 'digital', 'nobat', 'fit'),
  body: c => html`
${S('compare', 'Compare', 'Compare up to three models', C.compare(c), { white: true })}
<section class="section"><div class="wrap">
  <div class="spec-list">${c.site.products.map(x => html`
  <article class="spec" id="${x.id}">
    <div class="spec-img"><img src="${c.A(x.img)}" alt="${x.alt}" width="600" height="600" loading="lazy" decoding="async">
      ${x.popular ? html`<span class="tag tag-pop">Most popular</span>` : ''}</div>
    <div class="spec-body">
      <p class="code">${x.id}${x.popular ? ' · Most popular' : ''}</p>
      <h2>${x.name} <span class="spec-price">S$${x.price}</span></h2>
      <p class="lead-sm">${x.blurb}</p>
      <p class="best-for"><strong>Best for:</strong> ${x.bestFor}</p>
      <div class="pc"><div><h3>Advantages</h3><ul class="ticks">${x.pros.map(p => html`<li>${p}</li>`)}</ul></div>
        <div><h3>Considerations</h3><ul class="dashes">${x.cons.map(p => html`<li>${p}</li>`)}</ul></div></div>
      <p class="not-for"><strong>Not the best choice when:</strong> ${x.notFor}</p>
      <dl class="specs">
        <div><dt>Access</dt><dd>${x.access}</dd></div><div><dt>Power</dt><dd>${x.power === 'none' ? 'No battery' : 'Replaceable coin battery'}</dd></div>
        <div><dt>Code digits</dt><dd>${x.digits}</dd></div><div><dt>Orientation</dt><dd>${x.orientation}</dd></div>
        <div><dt>Backup</dt><dd>${x.backup}</dd></div><div><dt>Supplied with</dt><dd>${x.supplied}</dd></div>
        <div><dt>Colours</dt><dd>${x.colours.map(k => c.site.colours[k].label).join(', ')}</dd></div><div><dt>Door fit &amp; warranty</dt><dd>Confirmed in your written quote</dd></div>
      </dl>
      <div class="add-row add-row-wide">
        <label class="sr-only" for="col-${x.id}-spec">Colour for ${x.name}</label>
        <select id="col-${x.id}-spec" data-card-colour="${x.id}"${x.colours.length === 1 ? raw(' disabled') : ''}>${x.colours.map(k => html`<option value="${k}">${c.site.colours[k].label}</option>`)}</select>
        <button type="button" class="btn btn-blue" data-add="${x.id}" data-ev="add_to_order">Add to order</button>
        <a class="btn btn-green" href="${c.wa(`Hi, I'm interested in the ${x.id} ${x.name} (S$${x.price} installed). I'll send a photo of my mailbox.`)}" target="_blank" rel="noopener" data-ev="wa_product">${icon('wa')} Ask about ${x.id}</a>
      </div>
    </div>
  </article>`)}</div>
  <p class="fine">Door thickness, lock body length and product warranty differ by mailbox and model, so we confirm them against your photo in the written quote rather than publishing a figure that may not apply to your door.</p>
</div></section>
${S('', 'Something else?', 'Need a lock that is not listed?', html`<div class="catalog-grid cg-1">${C.askCard(c)}</div>`, { white: true })}` },

/* ------------------------------------------------------------------ PRICE */
{ path: 'letterbox-lock-price/', crumb: 'Letterbox lock price', eyebrow: 'Transparent pricing',
  title: 'Letterbox Lock Price Singapore (2026) | Full Cost from S$50',
  description: 'Letterbox lock replacement cost in Singapore: S$50–S$85 installed, +S$25 lost-key opening, +S$10 urgent. No call-out fee, no night rate. Full price list.',
  h1: 'Letterbox lock replacement cost in Singapore',
  lead: 'This is the complete price list. There is no call-out charge and no attendance fee, and the figure you are quoted in writing is the figure you pay.',
  faq: ['cost', 'callout', 'pay', '24h'], related: rel('products', 'lost', 'bulk', 'repair'),
  body: c => html`
${S('compare', 'Compare & what it costs', 'Side by side, with the real installed price', html`${C.compare(c)}${C.costs(c)}`, { white: true })}
${S('', 'Why one number', 'Why the price is a single number', prose(`
<p>Most locksmiths quote a part price, then add labour, a call-out and sometimes a travel surcharge once they are standing in your lobby. We price the finished job instead: the lock, removal of the old mechanism, fitting, alignment, testing and handover are one number.</p>
<p>That is only possible because letterbox locks are all we do. We are not squeezing a mailbox between two door jobs, so we are not pricing for the uncertainty.</p>
<h3>The only things that change the price</h3>
<ul class="ticks"><li><b>Lost-key opening</b> adds S$25 per unit, only when the mailbox is locked and you have no key.</li>
<li><b>Urgent installation</b> adds S$10, because it is a special arrangement outside our planned route.</li>
<li><b>A damaged or rusted door</b> may need repair before a lock will seat — quoted separately, and you can decline.</li>
<li><b>A non-standard enclosure</b> may need a different solution entirely.</li></ul>
<p>There is no night rate and no emergency multiplier. A 2am lost-key opening costs the same as a 2pm one.</p>`))}
${S('', 'Worked examples', 'What typical jobs actually cost', html`<div class="table-scroll" tabindex="0" role="region" aria-label="Example prices"><table class="compare"><thead><tr><th scope="col">Job</th><th scope="col">Calculation</th><th scope="col">Total</th></tr></thead><tbody>
<tr><th scope="row">Swap a working HDB key lock for P2 code lock</th><td>S$50</td><td><b>S$50</b></td></tr>
<tr><th scope="row">Lost key, open + P1 replacement</th><td>S$50 + S$25</td><td><b>S$75</b></td></tr>
<tr><th scope="row">Lost key at midnight, open + P4 digital, urgent</th><td>S$60 + S$25 + S$10</td><td><b>S$95</b></td></tr>
<tr><th scope="row">6 neighbours, P2 each, standard</th><td>6 × S$50 − 5%</td><td><b>S$285</b></td></tr>
<tr><th scope="row">12 units P8 for an MCST</th><td>12 × S$75 − 10%</td><td><b>S$810</b></td></tr>
</tbody></table></div>`, { white: true })}` },

/* ------------------------------------------------------------------ REPLACEMENT */
{ path: 'letterbox-lock-replacement/', crumb: 'Letterbox lock replacement', eyebrow: 'Replacement service',
  title: 'Letterbox Lock Replacement Singapore | HDB & Condo from S$50',
  description: 'Letterbox lock replacement across Singapore in 15–30 minutes. Keyed, combination or digital, from S$50 installed. Written price first, pay after you confirm.',
  h1: 'Letterbox lock replacement, Singapore-wide',
  lead: 'If your letterbox lock is seized, worn, damaged — or you simply want to stop carrying a key — replacement takes 15 to 30 minutes once we are on site.',
  faq: ['time', 'match', 'approval', 'cost'], related: rel('products', 'hdb', 'condo', 'repair'),
  body: c => html`
${S('', 'When to replace', 'When a letterbox lock needs replacing', html`${prose('<p>A letterbox lock is a small mechanism in a hostile position: in an open corridor or outdoors, operated daily, rarely maintained. The common failures are predictable — and each of these is a replacement, not a repair.</p>')}
${cards([['The key turns, the door stays shut', 'The cam has sheared or worked loose.', 'key'], ['Stiff or needs jiggling', 'The wafers are worn — the lock is weeks from failing.', 'bolt'], ['The barrel spins freely', 'The retaining nut has backed off. Your mailbox is currently unsecured.', 'shield'], ['Rust around the face', 'Common on coastal and ground-floor boxes, and usually terminal.', 'tag']])}`, { white: true })}
${S('how', '', '', C.how(c))}
${S('', 'On site', 'What we actually do on site', prose(`<p>We open the door, support it, and back off the retaining nut behind the face. The old barrel and cam come out as one piece. The new body goes in, and the cam is indexed to the swivel direction your particular mailbox needs — the step most DIY attempts get wrong.</p>
<p>We then tighten to the correct torque, test the throw against the strike at least five times, set your code with you or hand over the keys, and record a short video of the finished lock opening and closing.</p>`), { white: true })}
${S('products', 'Choose your lock', 'Nine models, one price each', C.productGrid(c))}
${S('gallery', 'Installation gallery', 'Real replacement jobs', C.gallery(c, c.site.gallery.slice(0, 8)), { white: true })}` },

/* ------------------------------------------------------------------ INSTALLATION */
{ path: 'letterbox-lock-installation/', crumb: 'Letterbox lock installation', eyebrow: 'Installation service',
  title: 'Letterbox & Mailbox Lock Installation Singapore | from S$50',
  description: 'Professional letterbox and mailbox lock installation in Singapore — new mailboxes, upgrades and project fit-outs. Supply + install from S$50, no call-out fee.',
  h1: 'Letterbox & mailbox lock installation',
  lead: 'New mailbox, an upgrade from keys to a code, or a whole development to fit out — we supply the lock and install it properly, with one written price.',
  faq: ['match', 'time', 'trade', 'pay'], related: rel('products', 'trade', 'bto', 'fit'),
  body: c => html`
${S('', 'Who it is for', 'Installation for every kind of mailbox', cards([
  ['New mailboxes', 'Freshly installed letterbox with no lock yet — we fit and align the lock to the strike.', 'home'],
  ['Keyless upgrades', 'Swap a working key lock for a battery-free combination or digital touch-PIN lock.', 'lock'],
  ['BTO and new condos', 'Change the lock that came with your new home, or let your contractor hand it to us.', 'building'],
  ['Projects', 'ID firms, developers and MCSTs — one model across every unit, one invoice.', 'crane']]), { white: true })}
${S('', 'Why professional installation', 'Why fitting is half the job', prose(`<p>Most lock failures we are called to are installation failures: the cam indexed to the wrong side, a nut that was never torqued, a body too short for the door so it rocks in the cut-out. A correctly fitted mid-range lock outlasts a badly fitted premium one.</p>
<ul class="ticks"><li>Lock body matched to your door thickness from your photo</li><li>Cam indexed to your mailbox's turning direction</li><li>Correct torque on the backing nut, tested five times against the strike</li><li>Code set with you, or keys handed over, and a completion video</li></ul>`))}
${S('products', 'Choose your lock', 'All 9 locks — installation included', C.productGrid(c), { white: true })}
${S('how', '', '', C.how(c))}` },

/* ------------------------------------------------------------------ 24 HOUR */
{ path: '24-hour-letterbox-locksmith/', crumb: '24-hour letterbox locksmith', eyebrow: 'Open 24 hours',
  title: '24-Hour Letterbox Locksmith Singapore | Flat +S$10 Urgent',
  description: '24-hour letterbox locksmith in Singapore. WhatsApp or call any hour, every day. Urgent installation is a flat +S$10 — no night rate, no emergency multiplier.',
  h1: '24-hour letterbox locksmith, Singapore-wide',
  lead: 'We answer WhatsApp and phone round the clock, every day of the year. Locked out of your mail at midnight is a normal call for us, not an exception.',
  faq: ['24h', 'lost', 'callout', 'pay'], related: rel('lost', 'price', 'repair', 'products'),
  body: c => html`
${S('', 'What 24 hours means', 'What “24 hours” actually means here', prose(`<p>It means someone reads your message and replies, at any hour. It does not mean we can always be at your block within the hour — we are a specialist trade, not an emergency dispatch fleet, and honesty about that is worth more to you than a promise we would break.</p>
<p>What we can tell you at 2am is the model that fits, the exact price in writing, and the earliest realistic window. Most late-night enquiries are fitted within hours.</p>`), { white: true })}
${S('', 'Urgent installation', 'One flat surcharge: +S$10', html`${prose(`<p>Choose urgent installation when you order and we make a special arrangement to reach you outside our planned route. That figure does not change with the hour. There is no night rate, no weekend rate and no public holiday rate.</p>`)}
${cards([['Your mailbox is unsecured', 'A sheared cam or a spinning barrel means anyone can open your mail. Worth S$10 to close straight away.', 'shield'], ['Something important is arriving', 'A bank card, a government letter, a document with a deadline.', 'clock'], ['You are moving out or handing over', 'Between-tenancy changes often cannot wait for the next routine run.', 'key']])}
<p class="fine">If none of those apply, take the standard slot. It is free, and the lock will be exactly the same.</p>`)}
${S('how', '', '', C.how(c), { white: true })}` },

/* ------------------------------------------------------------------ DIGITAL */
{ path: 'digital-letterbox-lock/', crumb: 'Digital letterbox lock', eyebrow: 'Digital models',
  title: 'Digital Letterbox Lock Singapore | Touch-PIN, Installed from S$60',
  description: 'Digital letterbox lock for HDB and condo — WT touch-PIN keypad, 4–14 digit code, low-battery warning. Supplied and installed from S$60. Honest advice on digital vs mechanical.',
  h1: 'Digital letterbox locks — touch-PIN keypad',
  lead: 'Two digital models, both with an electronic touch keypad and a low-battery warning that gives you weeks of notice rather than locking you out.',
  faq: ['digital-vs', 'battery', 'cost', 'time'], related: rel('nobat', 'products', 'hdb', 'bto'),
  body: c => html`
${S('products', '2 models in this range', 'Digital letterbox locks we supply and install', C.productGrid(c, ['P4', 'P7'], { filters: false }), { white: true })}
${S('', 'P4 or P7?', 'Choosing between P4 and P7', prose(`<p>The difference is geometry, not capability. <b>P4</b> is the standard vertical touch-PIN body and suits most HDB and condominium letterbox doors. <b>P7</b> is the horizontal layout, for narrow or short doors where a vertical keypad will not fit above or below the mail slot.</p>
<p>Send a photo and we will tell you which one your door takes. If both fit, take P4 — it is the more common body and spares are easier.</p>`))}
${S('', 'Honest advice', 'The honest case against digital', prose(`<p>We sell these and we fit these, but we will not pretend a battery is nothing. Seven of our nine models are fully mechanical, and for most residents one of those is the better long-term choice.</p>
<ul class="ticks"><li><b>Choose digital</b> if you specifically want a keypad: faster in a dim corridor, easier with wet hands, and a PIN is quicker than four dials.</li>
<li><b>Choose mechanical</b> if you want to fit it and forget it for a decade.</li>
<li><b>Avoid digital</b> on fully exposed outdoor mailboxes taking direct rain — fit a zinc-alloy mechanical model there instead.</li></ul>
<p><a href="${c.L('no-battery-letterbox-lock/')}">See the no-battery range →</a></p>`), { white: true })}` },

/* ------------------------------------------------------------------ NO BATTERY */
{ path: 'no-battery-letterbox-lock/', crumb: 'No-battery letterbox lock', eyebrow: 'Battery-free range',
  title: 'No-Battery Letterbox Lock Singapore | Combination, from S$50',
  description: 'Battery-free combination letterbox locks for HDB, condo and landed homes — 3 or 4-digit codes, code recovery, zinc-alloy outdoor options. Installed from S$50.',
  h1: 'No-battery combination letterbox locks',
  lead: 'Seven of our nine models contain no battery at all. Set a code, close the door, and forget the lock exists — which is what most people actually want from a letterbox.',
  faq: ['battery', 'digital-vs', 'cost', 'match'], related: rel('digital', 'landed', 'products', 'hdb'),
  body: c => html`
${S('products', '7 models in this range', 'Battery-free letterbox locks', C.productGrid(c, ['P1', 'P2', 'P3', 'P5', 'P6', 'P8', 'P9'], { filters: false }), { white: true })}
${S('', 'Why mechanical', 'Why mechanical is usually the right answer', prose(`<p>A letterbox lock is opened once a day for thirty seconds and then ignored. It does not need an app, a notification or a firmware update. It needs to work in ten years' time in a humid corridor with no maintenance, and a well-made mechanical combination lock does exactly that.</p>
<p>There is also nothing to be locked out by. No flat cell, no corroded battery contact, no keypad that stops responding in heavy rain.</p>
<h3>Three digits or four?</h3>
<p>A 3-digit code gives 1,000 combinations; a 4-digit code gives 10,000. For a letterbox in a normal residential block, three digits is genuinely sufficient. Choose four (P8 or P9) if your block has had mail tampering, or you simply want the extra margin.</p>
<h3>With or without a backup key?</h3>
<p>P2 is code only. P3, P5, P6, P8 and P9 come with a key that recovers a forgotten code — keep it somewhere other than the mailbox.</p>`))}` },

/* ------------------------------------------------------------------ LOST KEY */
{ path: 'lost-letterbox-key/', crumb: 'Lost letterbox key', eyebrow: 'Locked out of your mailbox',
  title: 'Lost Letterbox Key Singapore | Opened + New Lock from S$75',
  description: 'Lost your letterbox key? We open the locked mailbox and fit a new lock in the same visit — from S$75 all-in. Open 24 hours. Proof of authority required on site.',
  h1: 'Lost letterbox key? Opening & replacement in one visit',
  lead: 'We open the locked mailbox and fit a replacement lock the same visit. Opening is S$25 per unit on top of the lock and installation — so a typical job starts at S$75, confirmed in writing before we travel.',
  faq: ['lost', '24h', 'pay', 'cost'], related: rel('h24', 'price', 'nobat', 'hdb'),
  body: c => html`
<section class="section section-white"><div class="wrap"><div class="urgent-wide">
  <div><h2>${icon('bolt')} Locked out right now?</h2><p>Send one photo of the mailbox door and your postal sector. We are open 24 hours and will reply with the earliest slot and a written price before we travel.</p></div>
  <div class="btn-row"><a class="btn btn-green btn-lg" href="${c.wa(c.msg.urgent)}" target="_blank" rel="noopener" data-ev="wa_lost">${icon('wa')} WhatsApp a photo</a><a class="btn btn-ghost-light btn-lg" href="tel:${c.site.business.phoneE164}" data-ev="call_lost">${icon('phone')} ${c.site.business.phoneDisplay}</a></div>
</div></div></section>
${S('', 'What happens', 'How a lost-key job works', cards([
  ['Authorised access only', 'We verify on site that you are the resident, owner, tenant or an authorised person. ID is sighted only — never photographed, copied or retained.', 'id'],
  ['Same-visit replacement', 'Once opened, the new lock goes in straight away. Your mailbox is never left unsecured.', 'lock'],
  ['Go keyless this time', 'If losing keys is why you called, a battery-free code lock (P2, from S$50) means it cannot happen again.', 'battery'],
  ['You may not need a new lock', 'If the lock is healthy and only the key is lost, re-keying can be cheaper. We will tell you which applies.', 'tag']]))}
${S('', 'What to bring', 'Proof we ask to see', prose(`<ul class="ticks"><li><b>Resident or owner:</b> photo ID plus something linking you to the address — a utility bill, tenancy agreement, access card or addressed mail.</li>
<li><b>Tenant:</b> photo ID plus the tenancy agreement, or written confirmation from the landlord or agent.</li>
<li><b>Acting for a resident:</b> written authority from the resident naming you, plus your photo ID. We may call the resident to confirm.</li></ul>
<p>If authority cannot be established we stop work and charge nothing.</p>`), { white: true })}
${S('products', 'Choose the replacement', 'Pick the lock that goes in after opening', C.productGrid(c, null, { ask: false }))}` },

/* ------------------------------------------------------------------ HDB */
{ path: 'hdb-letterbox-lock/', crumb: 'HDB letterbox lock', eyebrow: 'HDB specialists',
  title: 'HDB Letterbox Lock Replacement | From S$50 Installed, 24 Hours',
  description: 'HDB letterbox lock replacement from S$50 installed. Keyed, battery-free combination or digital. No HDB approval needed for your own unit. Islandwide, every HDB town.',
  h1: 'HDB letterbox lock replacement',
  lead: 'HDB letterbox banks are the most standardised mailboxes in Singapore, which is why most jobs finish in under half an hour on the first visit.',
  faq: ['approval', 'match', 'cost', 'islandwide'], related: rel('bto', 'nobat', 'digital', 'lost'),
  body: c => html`
${S('', 'Approval', 'Do you need HDB approval?', prose(`<p>For the lock on your own unit's letterbox: <b>no</b>. The lock is yours to maintain and replace, in the same way the lock on your own front door is. You do not need a permit, an application or a letter.</p>
<p>Approval only enters the picture for block-wide work on a common-area mailbox bank. That needs the town council to sign off first, and we help prepare that request before anything is scheduled.</p>`), { white: true })}
${S('', 'Why it is straightforward', 'What makes HDB letterboxes easy to fit', prose(`<p>The standard HDB letterbox door uses a consistent cut-out and a door thickness that falls comfortably inside the clamping range of every model we carry. The variable is the cam swivel direction, which differs between bank generations and is set during fitting.</p>
<p>In practice all nine of our models will physically fit a standard HDB letterbox. Your choice is about how you want to open it, not about what will go in the hole.</p>`))}
${S('products', 'Most chosen in HDB blocks', 'The two models most HDB residents choose', html`${C.productGrid(c, ['P1', 'P2'], { filters: false, ask: false })}<p class="mt"><a class="btn btn-outline" href="${c.L('products/')}">See all 9 models →</a></p>`, { white: true })}
${S('areas', 'Islandwide', 'HDB towns and estates we cover', html`<p class="section-intro">${c.t.townsP}</p>${C.towns(c)}`)}` },

/* ------------------------------------------------------------------ BTO (new) */
{ path: 'bto-letterbox-lock/', crumb: 'BTO letterbox lock', eyebrow: 'New BTO owners',
  title: 'BTO Letterbox Lock Singapore | Change It After Key Collection',
  description: 'Just collected your BTO keys? Replace the letterbox lock with a digital, battery-free combination or keyed lock — installed from S$50. Group rates for neighbours.',
  h1: 'BTO letterbox lock — change it after key collection',
  lead: 'The lock on your new BTO letterbox has passed through several hands before yours. Replacing it is a 15–30 minute job, supplied and installed from S$50, and you pay only after you see it working.',
  faq: ['bto', 'approval', 'digital-vs', 'cost'], related: rel('hdb', 'digital', 'nobat', 'bulk'),
  body: c => html`
${S('', 'Which lock?', 'Which lock suits a new BTO flat?', html`<div class="table-scroll" tabindex="0" role="region" aria-label="BTO lock options"><table class="compare"><thead><tr><th scope="col">If you want…</th><th scope="col">Choose</th><th scope="col">Installed from</th></tr></thead><tbody>
<tr><th scope="row">No keys, no battery, ever</th><td><a href="${c.L('products/#P2')}">P2 Battery-Free Combination</a></td><td><b>S$50</b></td></tr>
<tr><th scope="row">Keyless, with a safety net</th><td><a href="${c.L('products/#P3')}">P3 Combination + Backup Key</a></td><td><b>S$55</b></td></tr>
<tr><th scope="row">A digital letterbox lock (touch PIN)</th><td><a href="${c.L('products/#P4')}">P4 WT Digital Touch-PIN</a></td><td><b>S$60</b></td></tr>
<tr><th scope="row">Easy dials for elderly parents</th><td><a href="${c.L('products/#P5')}">P5 Ergonomic Combination</a></td><td><b>S$60</b></td></tr>
<tr><th scope="row">Maximum codes (10,000)</th><td><a href="${c.L('products/#P8')}">P8 4-Digit High Security</a></td><td><b>S$75</b></td></tr>
</tbody></table></div>`, { white: true })}
${S('', 'Neighbours together', 'Collecting keys with your neighbours?', html`${prose('<p>Group orders from the same block get <b>5% off from 5 units</b> and <b>10% off from 10 units</b>, fitted in one coordinated visit. Share this page in your BTO Telegram or WhatsApp group and send us the block number and unit count.</p>')}<p><a class="btn btn-green" href="${c.wa(c.msg.group)}" target="_blank" rel="noopener" data-ev="wa_bto_group">${icon('wa')} Request a group quote</a></p>`)}
${S('products', 'All models', 'Every lock we fit in BTO flats', C.productGrid(c), { white: true })}` },

/* ------------------------------------------------------------------ CONDO */
{ path: 'condo-mailbox-lock/', crumb: 'Condo & MCST mailbox lock', eyebrow: 'Condo & MCST',
  title: 'Condo & MCST Mailbox Lock Replacement Singapore | from S$50',
  description: 'Condominium mailbox lock replacement from S$50 installed. Single units or whole mail rooms, MCST approval handled, one visit and one invoice.',
  h1: 'Condominium and MCST mailbox lock replacement',
  lead: "Whether it is one unit or an entire mail room, condominium work runs on the managing agent's terms — so we handle the approval side before anything is scheduled.",
  faq: ['approval', 'islandwide', 'cost', 'callout'], related: rel('bulk', 'trade', 'products', 'digital'),
  body: c => html`
${S('', 'Two kinds of job', 'Single unit or whole mail room', html`<div class="two-col">
<div class="panel"><h3>Single unit in a condo</h3><p>If it is your own unit's mailbox, this is the same job as any other letterbox lock: send a photo, get a written price, we fit it and you pay after you have confirmed it works.</p><p>The one condo-specific wrinkle is access. Mail rooms are often behind a residents' card reader, so either you meet us there or you arrange access with the concierge. Mention which when you send the photo.</p></div>
<div class="panel"><h3>Whole mail rooms and MCST work</h3><p>Block-wide replacement needs MCST or managing agent approval, a survey of the actual bank, and coordination so residents are not cut off from their mail.</p><p>We run these as one coordinated visit with a single invoice and a per-unit breakdown. 5+ units take 5% off; 10+ take 10%; 20+ are priced by written quote after the survey.</p></div></div>`, { white: true })}
${S('', 'For managing agents', 'What managing agents usually ask for', prose(`<ul class="ticks"><li>A written scope and per-unit price before the committee meets</li><li>A single consolidated invoice rather than per-resident billing</li><li>Confirmation that residents keep access throughout</li><li>A consistent model across the bank, so future maintenance is a single part number</li></ul><p>We provide all four in writing before you take it to the committee — no charge and no obligation.</p>`))}
${S('group', '', '', C.group(c), { dark: true })}` },

/* ------------------------------------------------------------------ LANDED */
{ path: 'mailbox-lock-replacement/', crumb: 'Landed & outdoor mailbox lock', eyebrow: 'Landed & outdoor',
  title: 'Mailbox Lock Replacement Singapore | Landed & Outdoor Mailboxes',
  description: 'Mailbox lock replacement for landed homes, gate posts and outdoor mailboxes in Singapore. Weather-rated zinc-alloy combination locks, installed from S$65.',
  h1: 'Mailbox lock replacement for landed homes and outdoor boxes',
  lead: 'A mailbox at a gate, on a pillar or free-standing in the open is a different engineering problem from a sheltered HDB letterbox bank — and it needs a different lock.',
  faq: ['battery', 'match', 'cost', 'islandwide'], related: rel('nobat', 'fit', 'repair', 'products'),
  body: c => html`
${S('', 'The problem', 'Why outdoor mailboxes eat locks', prose(`<p>Singapore gives an exposed mailbox lock the worst of everything: sustained high humidity, driving rain on the monsoon side, and direct afternoon sun that drives moisture in and out of the mechanism every day. A lock that lasts a decade in a sheltered corridor can seize within eighteen months on an exposed gate post.</p>
<p>Coastal estates are harder still. Salt accelerates corrosion on the cam and retaining hardware long before the visible face shows anything.</p>`), { white: true })}
${S('', 'What we fit', 'What we fit outdoors', html`${prose('<p>For exposed positions we steer strongly towards the zinc-alloy bodies — <b>P6</b> for a 3-digit code and <b>P9</b> for 10,000 combinations. Both are fully mechanical, so there is no battery contact to corrode and no keypad to fail in the rain.</p>')}${C.productGrid(c, ['P6', 'P9'], { filters: false, ask: false })}`)}
${S('', 'Not sure?', 'Unusual or imported mailbox?', html`<div class="catalog-grid cg-1">${C.askCard(c)}</div>`, { white: true })}` },

/* ------------------------------------------------------------------ TRADE */
{ path: 'interior-designers-developers/', crumb: 'Interior designers & developers', eyebrow: 'Trade & projects',
  title: 'Letterbox Locks for Interior Designers & Developers | Singapore',
  description: 'One-stop letterbox lock supply and installation for interior designers, renovation firms, developers, MCSTs and landlords. One model, written scope, one invoice.',
  h1: 'One-stop letterbox lock solution for trade and projects',
  lead: 'Interior designers, renovation firms, developers, MCSTs, managing agents, town councils, property agents and landlords all need the same four things: one consistent model, a written scope, work that lands on schedule, and a single invoice.',
  faq: ['trade', 'approval', 'time', 'pay'], related: rel('bulk', 'condo', 'install', 'products'),
  body: c => html`
${S('partners', 'Who we work with', 'Every kind of client', C.partners(c), { white: true })}
${S('', 'For ID firms', 'For interior designers and renovation firms', prose(`<p>The letterbox lock is usually the last thing anyone thinks about and the first thing the client notices on handover day. We fit to your programme, not ours — tell us the handover date and we work backwards from it.</p><p>One model across every unit keeps the look consistent and means the client has one set of instructions. You get a written per-unit scope up front and one consolidated invoice at the end.</p>`))}
${S('', 'For developers', 'For new construction and developers', prose(`<p>Whole-development mailbox bank fit-out before TOP or handover. We survey the actual bank first — cut-out sizes, door thickness, strike condition — because banks are rarely as uniform as the drawings suggest, and finding that out on installation day is how programmes overrun.</p><p>You get a written scope with a per-unit price you can put straight into the budget, a scheduled window, and a completion list showing every unit done.</p>`), { white: true })}
${S('', 'For landlords', 'For property agents and landlords', prose(`<p>Between-tenancy lock changes matter more than most landlords realise. An outgoing tenant who kept a key — or remembers the code — can still open the next tenant's mail, and that mail contains bank correspondence and identity documents.</p><p>We turn these around fast, and we are open 24 hours if the handover is tomorrow morning. For a unit you re-let repeatedly, a combination model is the better long-term choice: change the code, not the lock.</p>`))}` },

/* ------------------------------------------------------------------ BULK */
{ path: 'group-letterbox-lock-replacement/', crumb: 'Bulk letterbox lock replacement', eyebrow: 'Group & bulk',
  title: 'Bulk Letterbox Lock Replacement Singapore | 5–10% off',
  description: 'Group letterbox lock replacement for neighbours, blocks, condos, MCSTs and town councils. 5% off from 5 units, 10% off from 10, written quote from 20. One visit, one invoice.',
  h1: 'Group & bulk letterbox lock replacement',
  lead: 'Upgrading many letterboxes at once? Neighbours, MCSTs and town councils get group pricing, one coordinated visit and a single invoice.',
  faq: ['trade', 'approval', 'time', 'cost'], related: rel('condo', 'trade', 'bto', 'price'),
  body: c => html`
${S('group', '', '', C.group(c), { dark: true })}
${S('', 'The process', 'How a bulk job runs', cards([
  ['1. Survey', 'We survey a sample of the mailbox bank and confirm one compatible model.', 'photo'],
  ['2. Written scope', 'Per-unit price and schedule your committee or client can approve.', 'tag'],
  ['3. One visit', 'The block is completed in one coordinated visit, sequenced so residents keep mail access.', 'van'],
  ['4. One invoice', 'A single consolidated invoice and a completion list showing every unit.', 'check']]), { white: true })}
${S('', 'How to request', 'What to send us', prose('<p>Send your estate name, the number of units and a photo of one representative mailbox. We reply with a written bulk quote — no charge, no obligation.</p>'))}` },

/* ------------------------------------------------------------------ COMPATIBILITY */
{ path: 'compatibility-guide/', crumb: 'Will it fit?', eyebrow: 'Compatibility guide',
  title: 'Will It Fit? Letterbox Lock Compatibility Guide Singapore',
  description: 'How to check a replacement letterbox lock will fit your HDB or condo mailbox — the three photos we need, what decides compatibility, and our no-fit, no-fee promise.',
  h1: 'Will a new lock fit my letterbox?',
  lead: 'Most standard HDB and condominium letterbox doors take one of our nine models. This is how we check before you commit to anything.',
  faq: ['match', 'diy', 'cost'], related: rel('products', 'repair', 'landed', 'hdb'),
  body: c => html`
${S('', 'Three photos', 'The three photos we need', cards([
  ['1. The mailbox front', 'Straight-on, showing the whole door and the existing lock or keyhole.', 'photo'],
  ['2. The inside latch', 'Open the door if you can. We need to see the cam, nut and how the lock is held.', 'key'],
  ['3. The door edge', 'A side view of the door thickness, which decides which lock body will fit.', 'tag']]), { white: true, intro: 'We assess compatibility from your photos and confirm the model and price in writing. There is no charge for this assessment.' })}
${S('', 'What decides fit', 'What decides whether a lock fits', prose(`<ul class="ticks"><li><b>Door thickness</b> decides the lock body length and how much thread is left for the backing nut.</li><li><b>Clearance behind the panel</b> decides whether the cam can swing without fouling the mail slot or a neighbouring box.</li><li><b>Cut-out shape and size</b> decides whether a round-bodied lock will seat flush, or whether the hole is already oversized from a previous repair.</li></ul><p>This is why a photo of the door edge matters as much as the front. A lock that looks identical online can still be 4 mm too short for your door.</p>
<h3>Measuring it yourself</h3><p>You do not need to measure anything — photos are enough. If you prefer to, the useful figures are the door panel thickness at the edge and the diameter of the existing lock hole, in millimetres.</p>`))}
${S('', 'If it still does not fit', 'Our promise if something goes wrong', twoCol(
  '<h3>We confirmed a model and it does not fit</h3><p>That is our assessment error, not yours. We fit a suitable alternative at the confirmed price where one exists, or leave your mailbox as we found it — and you pay nothing, including no attendance fee.</p>',
  '<h3>Something was not visible in the photos</h3><p>Hidden rust, a bent door or a previous non-standard repair sometimes only appears on site. We stop, show you the problem, and give you a revised written price. You are free to decline and nothing is charged.</p>'), { white: true })}
${S('', 'Limits', 'Mailboxes we may not be able to service', prose(`<ul class="dashes"><li>Severely rusted, bent or forced doors usually need repair before a new lock will seat. We do not carry out door or panel repairs.</li><li>Mailboxes sealed or owned by a managing agent, MCST or town council need their written approval first.</li><li>Custom-built enclosures may have no compatible lock body — we will say so rather than force a fit.</li><li>Very shallow doors with no clearance behind the panel cannot take a standard cam-and-nut lock.</li><li>We do not service main-door, gate, vehicle, padlock or safe locks.</li></ul>`))}` },

/* ------------------------------------------------------------------ REPAIR */
{ path: 'repair-or-replace/', crumb: 'Repair or replace?', eyebrow: 'Honest guide',
  title: 'Repair or Replace Your Letterbox Lock? | Singapore Guide',
  description: 'When a Singapore letterbox lock is worth servicing and when to replace it. Jammed, stiff, spinning or rusted — an honest guide from a letterbox lock specialist.',
  h1: 'Should you repair or replace a letterbox lock?',
  lead: 'Sometimes a letterbox lock genuinely just needs servicing, and we will tell you so. Here is how to judge it before you spend anything.',
  faq: ['time', 'cost', 'pay', 'callout'], related: rel('replace', 'price', 'fit', 'lost'),
  body: c => html`
${S('', 'Decide in a minute', 'Service it, or replace it?', twoCol(
  '<h3>Worth servicing</h3><ul class="ticks"><li><b>Stiff but working, no visible rust.</b> Often just grit. A clean and a <i>dry</i> lubricant can buy years — oil attracts the dust that caused the problem.</li><li><b>Door catches, but the lock turns freely.</b> That is alignment, not the lock. A new lock would develop the same symptom.</li><li><b>Recently fitted lock behaving oddly.</b> Likely torque or cam indexing rather than a failed mechanism.</li></ul>',
  '<h3>Replace it</h3><ul class="dashes"><li><b>Visible rust</b> around the face or on the cam. Corrosion is terminal for a mechanism this small.</li><li><b>Key needs jiggling or lifting.</b> The wafers are worn; it will fail completely, usually within weeks.</li><li><b>Barrel spins without operating the cam.</b> The cam has sheared or the nut has backed off — your mailbox is unsecured now.</li></ul>'), { white: true })}
${S('', 'The economics', 'The economics, plainly', prose(`<p>A service call starts at S$25. A new lock fitted, tested and warranted starts at S$50. That S$25 difference is the entire decision.</p><p>If servicing has a genuine chance of giving you several more years, it is worth it and we will say so. If we are looking at a worn or corroded mechanism, spending S$25 to defer a S$50 job by a few months is simply a worse outcome — and we would rather tell you that than take the service fee twice.</p>`))}` },

/* ------------------------------------------------------------------ ABOUT */
{ path: 'about/', crumb: 'About us', eyebrow: 'About',
  title: 'About Letterbox Lock Singapore | Letterbox Lock Specialist',
  description: 'Letterbox Lock Singapore is a dedicated letterbox and mailbox lock specialist for HDB, condo and landed homes. How we work, how we verify authority and where we say no.',
  h1: 'About Letterbox Lock Singapore',
  lead: 'A specialist letterbox and mailbox lock service for Singapore homes, condominiums, managing agents and the trade — open 24 hours.',
  faq: Object.keys({ cost: 1, '24h': 1, pay: 1, lost: 1, approval: 1, match: 1, callout: 1, trade: 1 }), related: rel('products', 'price', 'fit', 'trade'),
  body: c => html`
${S('', 'What we do', 'What we do — and what we do not', prose(`<p>We work on letterbox and mailbox locks only: HDB letterboxes, condominium mail compartments, landed-home mailboxes and weather-exposed outdoor letterboxes. We replace worn or jammed locks, open mailboxes when the only key is lost, and upgrade residents to keyless combination or digital touch-PIN locks.</p><p>We do not take main-door, gate, vehicle, padlock or safe work, so every visit is made by someone who works on letterboxes every day and carries the right parts.</p>`), { white: true })}
${S('', 'Track record', 'Verified by customers', html`${prose(`<p>Before this website, most of our customers found us on Carousell, where we have sold and installed letterbox locks for years. Our seller profile shows a <b>${c.rv.carousell.rating}</b> rating from <b>${c.rv.carousell.count}</b> reviews (${c.rv.carousell.note}, ${c.rv.carousell.asOf}).</p>`)}<p class="btn-row"><a class="btn btn-outline" href="${c.L('#reviews')}">Read customer reviews</a> <a class="btn btn-outline" href="${c.site.business.carousellUrl}" target="_blank" rel="noopener">${icon('carousell')} Carousell profile</a></p>`)}
${S('', 'Authorisation', 'Authorisation before any mailbox is opened', html`${prose('<p>Opening a locked mailbox is security-sensitive, so we verify authority on site every time — no exceptions, including for regular customers.</p>')}
${cards([['Resident or owner', 'Photo ID together with something linking you to the address — a utility bill, tenancy agreement, access card or addressed mail.', 'home'], ['Tenant', 'Photo ID plus the tenancy agreement, or written confirmation from the landlord or agent.', 'key'], ['Managing agent, MCST or town council', 'A work order or letter on letterhead identifying the blocks and units, plus staff identification on site.', 'building'], ['Acting for a resident', 'Written authority from the resident naming you, plus your photo ID. We may call the resident to confirm.', 'id']])}
${prose('<h3>How we handle your identification</h3><p>We only sight identification — we do not photograph, scan, copy or retain it. Our job record notes that the check was completed and the type of document sighted. If authority cannot be established we stop work and charge nothing.</p>')}`, { white: true })}
${S('', 'Hours', 'Our service hours', prose(`<p>We answer WhatsApp and phone <b>24 hours a day, every day</b>, including public holidays. Standard jobs join our next planned route through your postal sector; urgent installation at any hour is a flat +S$10.</p><p>Standard supply and installation starts from S$${c.site.pricing.from}, and lost-key opening from S$${c.site.pricing.unlockFee} per unit. <a href="${c.L('letterbox-lock-price/')}">Full price list →</a></p>`))}` },
];

/* ---------------------------------------------------------------- LEGAL */
export const LEGAL = [
{ path: 'warranty/', crumb: 'Warranty', title: 'Warranty | Letterbox Lock Singapore',
  description: 'Workmanship and product warranty for letterbox and mailbox locks supplied and installed by Letterbox Lock Singapore.',
  h1: 'Warranty', body: c => legal(`
<p class="lead">Every installation carries a workmanship warranty, and every lock we supply carries the manufacturer's product warranty. Both are confirmed in writing with your quote.${c.site.business.warrantyText ? ' ' + c.site.business.warrantyText + '.' : ''}</p>
<h2>What the workmanship warranty covers</h2><p>The way the lock was fitted: seating, torque, cam indexing and alignment against the strike. If the lock works loose, binds, mis-catches or fails to engage because of how it was installed, we return and put it right at no charge.</p>
<h2>What the product warranty covers</h2><p>Manufacturing defects in the lock itself — a failed mechanism, a defective keypad, a cam that shears under normal use. We handle the replacement for you rather than sending you to the manufacturer.</p>
<h2>How long the warranty runs</h2><p>The workmanship warranty begins the day the lock is installed and confirmed by you. The product warranty period is set by the manufacturer and differs between mechanical and electronic models, so we state the exact figure on your quote. Keep the WhatsApp thread from your installation — it contains the quote, the completion video and the date, which is all the proof of purchase we need.</p>
<h2>What is not covered</h2><ul><li>Deliberate damage, vandalism or forced entry.</li><li>Damage caused by anyone other than us working on the lock after installation.</li><li>Corrosion in an exposed position where a weather-resistant model was recommended and declined.</li><li>Normal battery replacement on the digital models.</li><li>Loss of a key or a forgotten code.</li><li>Pre-existing damage to the mailbox door or enclosure that was disclosed before work began.</li></ul>
<h2>If the same fault comes back</h2><p>If we have already returned once for the same fault and it recurs, we replace the lock outright. Where a model is no longer available, we fit the nearest equivalent at no additional cost, even where that lock sits at a higher price point.</p>
<h2>How to make a claim</h2><p>WhatsApp or call us on ${c.site.business.phoneDisplay} with a short description and, if you can, a photo or video. We answer 24 hours. There is no surcharge on a warranty visit, even an urgent one.</p>
<h2>Bulk and project work</h2><p>For MCSTs, managing agents, developers and interior design firms, the warranty is held at project level. The completion list issued at handover is the reference document — a resident who reports a fault does not need to produce anything.</p>`) },
{ path: 'terms/', crumb: 'Terms of service', title: 'Terms of Service | Letterbox Lock Singapore',
  description: 'Terms governing letterbox and mailbox lock supply and installation by Letterbox Lock Singapore — quotes, pricing, authorisation, payment and liability.',
  h1: 'Terms of service', body: c => legal(`
<p class="lead">These terms apply to every letterbox and mailbox lock job we quote and carry out.</p>
<h2>1. What we do</h2><p>We supply and install letterbox and mailbox locks in Singapore, 24 hours a day. We do not service door locks, gate locks, car locks, safes or access control systems.</p>
<h2>2. Quotes and prices</h2><p>Prices on this website are indicative. The written quote issued after we review your photo is the price that applies. It does not change unless you request additional work, or a condition not visible in your photo is found on site — in which case we stop, tell you the revised figure, and you may decline without charge. There is no call-out charge and no attendance fee. The only surcharge is S$${c.site.pricing.urgentFee} for urgent installation, stated in writing before we travel.</p>
<h2>3. Authorisation to open a mailbox</h2><p>Where a locked mailbox must be opened, you must be the resident, owner, tenant or an authorised person for that unit, and able to demonstrate this on site. ID is sighted only and never copied or recorded. We will refuse to open a mailbox where authorisation cannot be shown; no charge arises. Common-area mailbox banks require MCST, managing agent or town council approval before work begins.</p>
<h2>4. Payment</h2><p>Payment falls due after the installation is complete and you have confirmed it, in person or after viewing the completion video. We accept PayNow, cash and bank transfer. No deposit is taken and we do not collect card details.</p>
<h2>5. No fit, no fee</h2><p>If we confirmed a model from a photo you supplied and it does not fit on arrival, no charge of any kind arises. This does not apply where the photo was not of the mailbox to be worked on, or the mailbox was altered between quoting and our arrival.</p>
<h2>6. Scheduling</h2><p>We schedule by route. Your postal sector determines which run reaches you, and we confirm an arrival window before travelling. Windows are given in good faith and may be affected by traffic, access restrictions or preceding jobs. Urgent availability is subject to the day's schedule, your location and stock.</p>
<h2>7. Your responsibilities</h2><p>Provide accurate information about the mailbox, ensure access at the agreed window, and obtain any management approval required for common-area work. Codes and keys are handed to you on completion; their subsequent security is your responsibility.</p>
<h2>8. Liability</h2><p>We are responsible for our workmanship and for the locks we supply, as set out in our <a href="${c.L('warranty/')}">Warranty</a>. We are not liable for pre-existing damage, for corrosion or wear disclosed before work began, for the contents of any mailbox, or for loss arising from a code or key you have disclosed to a third party. Nothing in these terms limits liability that cannot lawfully be limited.</p>
<h2>9. Governing law</h2><p>These terms are governed by the laws of the Republic of Singapore.</p>`) },
{ path: 'cancellation/', crumb: 'Cancellation', title: 'Cancellation Policy | Letterbox Lock Singapore',
  description: 'How to cancel or reschedule a letterbox lock installation with Letterbox Lock Singapore. No deposit, no cancellation fee before we travel.',
  h1: 'Cancellation policy', body: c => legal(`
<p class="lead">There is no deposit and no cancellation fee. Because nothing is charged until the job is done and confirmed, cancelling costs you nothing.</p>
<h2>Cancelling before we travel</h2><p>Message or call us any time before your arrival window and the job is cancelled — including urgent bookings, where the S$${c.site.pricing.urgentFee} surcharge then does not apply. Notice is appreciated, because the slot goes back into the route, but late notice does not create a charge.</p>
<h2>If we have already arrived</h2><p>If we cannot proceed because there is no access, no one present, or authorisation cannot be shown, we will contact you and reschedule. We do not charge an attendance fee for a first occurrence. For repeated no-access visits we may ask that the next appointment be confirmed the day before.</p>
<h2>Rescheduling</h2><p>Rescheduling is free. Your job moves to the next run through your postal sector, with a fresh arrival window.</p>
<h2>If we cancel</h2><p>If a preceding job overruns, access is restricted, or stock is delayed, we tell you as early as we can and offer the next window. If we cannot supply the model you were quoted, we offer the nearest equivalent at the quoted price or lower. If we cannot make an urgent slot we promised, the urgent surcharge is dropped.</p>
<h2>After installation</h2><p>Once the lock is fitted and you have confirmed it works, the job is complete and payable. If you are not satisfied, do not confirm it — tell us what is wrong and we will put it right first.</p>`) },
{ path: 'privacy-policy/', crumb: 'Privacy Policy', title: 'Privacy Policy (PDPA) | Letterbox Lock Singapore',
  description: 'How Letterbox Lock Singapore collects, uses and protects your personal data under the Singapore Personal Data Protection Act (PDPA).',
  h1: 'Privacy policy', body: c => legal(`
<p class="lead">We collect the minimum needed to quote and complete your job. We do not sell data, we do not run advertising trackers, and we keep identifying details out of WhatsApp links.</p>
<h2>What we collect</h2><ul><li><b>To quote:</b> the photo you send, your product choice, quantity, the condition of the mailbox, whether you need urgent installation, and your postal sector.</li><li><b>To complete the job:</b> your name, contact number, block, unit and full postal code — provided by you inside the WhatsApp chat.</li><li><b>On site:</b> where a locked mailbox must be opened, we sight proof of authorisation. ID is never photographed, copied, scanned or recorded.</li><li><b>Job record:</b> the completion video and a record of the work done and price agreed.</li></ul>
<h2>How the order form protects you</h2><p>The order form builds a WhatsApp message containing only your product choice, quantity, mailbox condition, scheduling choice, the 2-digit postal sector and the estimate. Your block, unit and full postal code are never placed in the link, because URLs are stored in browser history and can be logged. The copy button lets you paste those details into the encrypted chat instead. Your order list is stored only in your own browser (localStorage) and can be cleared at any time.</p>
<h2>Why we hold it and for how long</h2><p>To prepare a quote, schedule and complete the installation, provide the warranty and meet record-keeping obligations. Job records are kept for as long as the warranty runs plus any period required by law, then deleted. Enquiries that do not become jobs are deleted once clearly closed.</p>
<h2>Who we share it with</h2><p>No one, other than where required by law. We do not sell, rent or trade personal data.</p>
<h2>Cookies and analytics</h2><p>This site does not use advertising cookies. Where we measure how the site is used, it is limited to aggregate interaction counts — not who you are. WhatsApp conversations are governed by WhatsApp's own privacy terms.</p>
<h2>Your rights under the PDPA</h2><p>Under Singapore's Personal Data Protection Act you may request access to the personal data we hold about you, request correction, and withdraw consent. Contact us on ${c.site.business.phoneDisplay} or WhatsApp — we answer 24 hours.</p>`) },
];

/* ---------------------------------------------------------------- RENDER */
export function innerBody(c, d) {
  const b = c.site.business;
  const hero = html`
<section class="page-hero"><div class="wrap">
  ${C.crumbs(c, [[d.path, d.crumb]])}
  ${d.eyebrow ? html`<p class="eyebrow">${d.eyebrow}</p>` : ''}
  <h1>${d.h1}</h1>
  ${d.lead ? html`<p class="lead">${d.lead}</p>` : ''}
  ${d.legal ? '' : html`<div class="hero-actions">
    <a class="btn btn-green btn-lg" href="${c.wa(c.msg.quote)}" target="_blank" rel="noopener" data-ev="wa_page_hero">${icon('wa')} Send a photo on WhatsApp</a>
    <a class="btn btn-white btn-lg" href="tel:${b.phoneE164}" data-ev="call_page_hero">${icon('phone')} ${b.phoneDisplay}</a>
  </div>
  <ul class="proof"><li>${icon('check')} From S$${c.site.pricing.from} installed</li><li>${icon('check')} Open 24 hours</li><li>${icon('check')} Pay after you confirm</li><li>${icon('star')} ${c.rv.carousell.rating} · ${c.rv.carousell.count} Carousell reviews</li></ul>`}
</div></section>`;
  const faqBlock = d.faq ? html`
<section class="section" id="faq"><div class="wrap faq"><p class="eyebrow">${c.t.faqEyebrow}</p><h2>Common questions</h2>${C.faq(c, d.faq)}</div></section>` : '';
  return html`${hero}${raw(String(d.body(c)))}${faqBlock}${d.related ? C.related(c, d.related) : ''}${d.legal ? '' : C.cta(c)}`;
}

export function innerSchema(c, d) {
  const g = [webPageSchema(c, d.h1, d.description), breadcrumbSchema(c, [[d.path, d.crumb]])];
  if (!d.legal) g.push({ '@type': 'Service', name: d.h1, provider: { '@id': c.site.business.url + '#business' }, areaServed: { '@type': 'Country', name: 'Singapore' }, url: c.site.business.url + d.path,
    offers: { '@type': 'AggregateOffer', priceCurrency: 'SGD', lowPrice: String(c.site.pricing.from), highPrice: String(c.site.pricing.to) } });
  if (d.faq) g.push(faqSchema(d.faq.map(k => c.site.faq[k])));
  return { '@context': 'https://schema.org', '@graph': g };
}
