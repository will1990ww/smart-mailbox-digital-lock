/**
 * Problem guides and how-to pages (V4.2). Each page answers ONE distinct question and links to the
 * service that solves it. Prices and claims come from src/data, so they never drift from the rest of the site.
 * URL /guides/how-to-change-letterbox-lock/ existed on the old live site and is kept.
 */
import { CLAIMS, EXTRAS } from '../data/business.mjs';
import { priceRange, byId } from '../data/catalog.mjs';
import { esc, section, productGrid, steps, faqList, table, related, tiles, ctaGroup, btnWa, picture } from '../lib/html.mjs';
import { FAQ } from './pages.mjs';

const home = ['Home', '/'];
const hub = ['Problems & guides', '/guides/'];
/** @param {string} title @param {string} path */
const crumbs = (title, path) => [home, hub, [title, path]];

/** Page head shared by all guides: H1, short answer, and the three contact actions. */
const head = (h1, lead, waText) =>
  `<section class="page-head"><div class="wrap narrow"><h1>${esc(h1)}</h1><p class="lead">${lead}</p>${ctaGroup({ waText })}</div></section>`;

/** @returns {import('./pages.mjs').Page[]} */
export function guidePages() {
  const R = priceRange(), E = EXTRAS;
  const lostFrom = R.low + E.lostKeyPerUnit;
  /** @type {import('./pages.mjs').Page[]} */
  const P = [];

  /* ------------------------------------------------------------------ hub */
  P.push({ path: '/guides/', lang: 'en', crumbs: [home, hub],
    title: 'Letterbox Lock Problems & Guides | Singapore',
    description: 'Fix common letterbox lock problems: superglued keyhole, broken key, wrong cam size or direction, and how to change a letterbox lock yourself.',
    h1: 'Letterbox lock problems and guides',
    body: `<section class="page-head"><div class="wrap"><h1>Letterbox lock problems and guides</h1><p class="lead">Short, practical answers to the problems we see most. Each guide tells you what you can safely try yourself, and when it is quicker to send us a photo.</p>${ctaGroup()}</div></section>
${section({ h2: 'Something has gone wrong', body: tiles([
    ['Superglued or vandalised lock', 'What to do first, and why it is a replacement job', '/guides/superglued-letterbox-lock/'],
    ['Broken key stuck in the lock', 'Stop turning, then extract or replace', '/guides/broken-key-stuck-in-letterbox-lock/'],
    ['Lost letterbox key', `Opened and replaced in one visit, from S$${lostFrom}`, '/lost-letterbox-key/'],
    ['Jammed or stiff lock', 'Safe checks, and when a repair is enough', '/repair-or-replace/'],
  ]) })}
${section({ tone: 'soft', h2: 'Choosing and fitting a lock', body: tiles([
    ['Cam size: 16mm or 20mm?', 'What the numbers mean and how to measure', '/guides/letterbox-lock-cam-size/'],
    ['Clockwise or anti-clockwise?', 'How to tell which way your letterbox locks', '/guides/clockwise-or-anticlockwise-letterbox-lock/'],
    ['How to change a letterbox lock', 'Step by step, if you prefer to do it yourself', '/guides/how-to-change-letterbox-lock/'],
    ['Will it fit? Compatibility guide', 'The three checks that decide fit', '/compatibility-guide/'],
  ]) })}` });

  /* ------------------------------------------------------- superglued lock */
  const glueFaqs = [
    ['Can I dissolve the glue myself?', 'We do not recommend it. Solvents and picks tend to push glue further into the lock and can mark the door finish. Even if a key turns again, the lock is usually unreliable afterwards. Take photos and leave the lock as it is.'],
    ['Should I make a police report?', 'If you think the damage was deliberate, or it has happened before, you may wish to report it to the police. Take clear photos before anything is removed, so you have a record.'],
    ['How much does it cost?', `It is a replacement: the installed lock price (S$${R.low}–S$${R.high}). If the mailbox is locked and cannot be opened normally, opening adds S$${E.lostKeyPerUnit} per unit. We confirm the total from your photo before we visit.`],
    ['How do I stop it happening again?', `Switch to a combination lock. There is no keyhole to glue. The 4-digit P8 (S$${byId.P8.price}) has 10,000 combinations and no battery.`],
  ];
  P.push({ path: '/guides/superglued-letterbox-lock/', lang: 'en', crumbs: crumbs('Superglued lock', '/guides/superglued-letterbox-lock/'), service: 'Vandalised letterbox lock replacement', faqs: glueFaqs,
    title: 'Superglued Letterbox Lock | What to Do and Replacement Cost',
    description: `Letterbox keyhole superglued or tampered with? What to do first, why it is a replacement job, and the cost: installed locks from S$${R.low}.`,
    h1: 'Superglued or vandalised letterbox lock',
    body: `${head('Superglued or vandalised letterbox lock', 'Glue in a keyhole cannot be cleaned out reliably, so this is a <strong>replacement</strong> job. Do these four things first, then send us a photo.', "Hi, someone has glued my letterbox lock. I'll send a photo and my postal code.")}
${section({ narrow: true, h2: 'What to do first', body: `<div class="split align-start">${picture('sample-corridor-at-night', { eager: true, sizes: '(min-width: 760px) 380px, 92vw' })}<ol class="list">
<li><strong>Do not force a key in.</strong> It can snap and leave two problems instead of one.</li>
<li><strong>Take clear photos</strong> of the lock and the door before anything is touched.</li>
<li><strong>Consider a police report</strong> if you think it was deliberate or it has happened before.</li>
<li><strong>Send us the photos</strong> with your postal code. We confirm the replacement and the price before we come.</li></ol></div>` })}
${section({ tone: 'soft', h2: 'What we do on site', body: steps([
    ['Check access', CLAIMS.idCheck.text],
    ['Remove the damaged lock', 'We take out the glued lock, opening the box first if it is locked.'],
    ['Fit a new lock', 'Usually a code lock, so there is no keyhole to glue again.'],
    ['You check, then pay', `${CLAIMS.payLast.text}.`],
  ]) })}
${section({ h2: 'Locks with no keyhole', intro: 'Code locks remove the target. These are the usual choices after vandalism.', body: productGrid({ ids: ['P8', 'P2', 'P9'], headingLevel: 3 }) })}
${section({ tone: 'soft', h2: 'Superglued lock questions', body: faqList(glueFaqs), narrow: true })}
${section({ body: related([['Broken key stuck in the lock', '/guides/broken-key-stuck-in-letterbox-lock/'], ['Repair or replace?', '/repair-or-replace/'], ['Lost letterbox key', '/lost-letterbox-key/'], ['Price list', '/letterbox-lock-price/']]) })}` });

  /* --------------------------------------------------------- broken key */
  const keyFaqs = [
    ['Can you just pull the broken piece out?', 'Sometimes, if part of the key is still showing. But a lock that snaps a key is usually worn, and the spare key will often snap too. Replacing the lock costs little more and comes with our warranty.'],
    ['The box is locked and the key snapped. What does it cost?', `It is handled like a lost key: the installed lock price plus S$${E.lostKeyPerUnit} per unit for opening. A typical job starts at S$${lostFrom}. We confirm the total before we visit.`],
    ['Should I use superglue to pull the piece out?', 'No. If the glue runs into the lock, it turns a simple job into a replacement and can damage the door.'],
    FAQ.warranty,
  ];
  P.push({ path: '/guides/broken-key-stuck-in-letterbox-lock/', lang: 'en', crumbs: crumbs('Broken key stuck', '/guides/broken-key-stuck-in-letterbox-lock/'), service: 'Broken key extraction and letterbox lock replacement', faqs: keyFaqs,
    title: 'Broken Key Stuck in Letterbox Lock | What to Do',
    description: `Key snapped inside your letterbox lock? What to do and not do, when extraction works, and replacement from S$${R.low} installed, or S$${lostFrom} if locked.`,
    h1: 'Broken key stuck in a letterbox lock',
    body: `${head('Broken key stuck in a letterbox lock', 'A key usually snaps because the lock or key is worn. Pulling the piece out fixes today; replacing the lock fixes the cause.', "Hi, a key has snapped inside my letterbox lock. I'll send a photo and my postal code.")}
${section({ narrow: true, h2: 'Do and do not', body: table({ caption: 'What to do when a key breaks in a letterbox lock', head: ['', 'Why'], rows: [
    ['<strong>Do</strong> stop turning straight away', 'Every turn pushes the piece further in'],
    ['<strong>Do</strong> keep the broken half', 'It shows which lock you have'],
    ['<strong>Do</strong> take a photo of the keyhole', 'We can tell if extraction is possible'],
    ['<strong>Do not</strong> push the spare key in', 'It can jam behind the broken piece'],
    ['<strong>Do not</strong> use superglue on the piece', 'Glue in the lock means a replacement'],
  ] }) })}
${section({ tone: 'soft', h2: 'Extract or replace?', body: table({ caption: 'Extracting a broken key compared with replacing the lock', head: ['Situation', 'Usually', 'Cost'], rows: [
    ['Piece visible, box open, lock turns freely', 'Extraction may work; we check from your photo', 'Confirmed before we visit'],
    ['Piece flush or deep inside, box open', 'Replace the lock', `S$${R.low}–S$${R.high} installed`],
    ['Box locked', 'Open and replace in one visit', `From S$${lostFrom}`],
    ['Lock already stiff or worn', 'Replace the lock', `S$${R.low}–S$${R.high} installed`],
  ] }) })}
${section({ h2: 'Go keyless so it cannot happen again', body: productGrid({ ids: ['P2', 'P3', 'P4'], headingLevel: 3 }) })}
${section({ tone: 'soft', h2: 'Broken key questions', body: faqList(keyFaqs), narrow: true })}
${section({ body: related([['Lost letterbox key', '/lost-letterbox-key/'], ['Superglued lock', '/guides/superglued-letterbox-lock/'], ['Repair or replace?', '/repair-or-replace/'], ['Price list', '/letterbox-lock-price/']]) })}` });

  /* ------------------------------------------------------------ cam size */
  const camFaqs = [
    FAQ.cam,
    ['Are 16mm and 20mm the cam length or the body length?', 'It depends on the seller. Some listings quote the length of the lock body (how far it goes through the door), others the cam. Ask which one before you buy, or send us a photo and we will confirm a model that fits.'],
    ['Can I reuse my old cam on a new lock?', 'Sometimes, if the new lock has the same spindle shape. It is not guaranteed across brands, which is one reason we confirm the model from your photo.'],
    FAQ.fit,
  ];
  P.push({ path: '/guides/letterbox-lock-cam-size/', lang: 'en', crumbs: crumbs('Cam size', '/guides/letterbox-lock-cam-size/'), faqs: camFaqs,
    title: 'Letterbox Lock Cam Size: 16mm vs 20mm and How to Measure',
    description: 'What 16mm, 20mm and 30mm mean in letterbox lock listings, the two measurements people confuse, and how to measure yours before you buy.',
    h1: 'Letterbox lock cam size: how to measure',
    body: `${head('Letterbox lock cam size: how to measure', 'Online listings quote sizes such as 16mm, 20mm or 30mm, but sellers do not always measure the same thing. Here is what to check before you buy.', "Hi, can you tell me which letterbox lock size fits my mailbox? I'll send photos of the front and inside of the door.")}
${section({ narrow: true, h2: 'Two measurements people confuse', body: table({ caption: 'Body length compared with cam length', head: ['Measurement', 'What it is', 'If it is wrong'], rows: [
    ['Body length', 'How far the lock body passes through the door', 'Too short: the nut will not tighten. Too long: the cam hits the inside of the box.'],
    ['Cam length', 'How far the flat bar reaches behind the frame', 'Too short: the door rattles open. Too long: the lock will not turn.'],
  ] }) + '<p class="gap-top">When a listing says “20mm”, ask the seller whether that is the body or the cam.</p>' })}
${section({ tone: 'soft', h2: 'How to measure (box open)', body: steps([
    ['Door thickness', 'Measure the door at the lock hole, plus any frame lip the body must clear.'],
    ['Cam reach', 'Measure from the centre of the lock hole to just past the frame edge the cam locks behind.'],
    ['Cam shape', 'Note whether the cam is straight or bent (offset), and photograph it.'],
    ['Direction', 'Note which way it turns to lock. See the direction guide.'],
  ]) + '<p class="center gap-top"><a href="/guides/clockwise-or-anticlockwise-letterbox-lock/">Clockwise or anti-clockwise? How to tell</a></p>' })}
${section({ narrow: true, h2: 'Box locked, or no ruler?', body: `<p>Send one straight-on photo of the letterbox front. If you can open it, add one of the inside of the door showing the back of the lock and the cam. We confirm a model that fits before we come.</p><p>${esc(CLAIMS.noFitNoFee.text)}.</p><p>${btnWa('Send a photo to check fit', "Hi, can you check which letterbox lock fits my mailbox? I'll send a photo of the front (and inside if it opens).")}</p>` })}
${section({ tone: 'soft', h2: 'Cam size questions', body: faqList(camFaqs), narrow: true })}
${section({ body: related([['Clockwise or anti-clockwise?', '/guides/clockwise-or-anticlockwise-letterbox-lock/'], ['Will it fit? Compatibility guide', '/compatibility-guide/'], ['How to change a letterbox lock', '/guides/how-to-change-letterbox-lock/'], ['All locks & prices', '/products/']]) })}` });

  /* ------------------------------------------------------------ direction */
  const dirFaqs = [
    ['Can the direction be changed on a new lock?', 'On many letterbox locks the cam can be fitted either way round, so the same lock suits both directions. Check before buying, or let us set it when we install.'],
    ['The lock turns but the door will not stay shut. Why?', 'The cam is probably swinging the wrong way, or it is too short to reach behind the frame. Check the direction first, then the cam length.'],
    FAQ.diy,
  ];
  P.push({ path: '/guides/clockwise-or-anticlockwise-letterbox-lock/', lang: 'en', crumbs: crumbs('Clockwise or anti-clockwise', '/guides/clockwise-or-anticlockwise-letterbox-lock/'), faqs: dirFaqs,
    title: 'Clockwise or Anti-Clockwise Letterbox Lock? How to Tell',
    description: 'Letterbox locks are sold as clockwise or anti-clockwise. How to tell which way your letterbox locks, and how to set the cam so the door stays shut.',
    h1: 'Clockwise or anti-clockwise letterbox lock?',
    body: `${head('Clockwise or anti-clockwise letterbox lock?', 'The direction depends on which side of the lock the frame is. Get it wrong and the lock turns, but the door does not stay shut.', "Hi, I'm not sure which way my letterbox lock turns. I'll send photos of the front and inside of the door.")}
${section({ narrow: true, h2: 'How to tell', body: `<div class="split align-start">${picture('sample-hdb-letterbox-wall', { eager: true, sizes: '(min-width: 760px) 380px, 92vw' })}<ol class="list">
<li>Stand facing the letterbox door.</li>
<li>Find the frame edge the cam must swing behind. It is usually the side nearest the lock.</li>
<li>If the door is open, look at the old cam in the locked position: it points towards that edge.</li>
<li>Imagine turning the key or dial to lock. If the cam moves towards the edge with a clockwise turn, you need a clockwise-locking setup; otherwise anti-clockwise.</li></ol></div>` })}
${section({ tone: 'soft', h2: 'Check before you buy', body: table({ caption: 'Direction checks', head: ['Check', 'Why it matters'], rows: [
    ['Does the listing say clockwise, anti-clockwise or reversible?', 'Reversible cams save a return'],
    ['Is the cam straight or bent?', 'A bent cam may need to face the other way'],
    ['Test with the door open first', 'You can see the cam catch the frame before you shut it'],
  ] }) })}
${section({ h2: 'Direction questions', body: faqList(dirFaqs), narrow: true })}
${section({ body: related([['Cam size: 16mm or 20mm?', '/guides/letterbox-lock-cam-size/'], ['How to change a letterbox lock', '/guides/how-to-change-letterbox-lock/'], ['Will it fit? Compatibility guide', '/compatibility-guide/']]) })}` });

  /* -------------------------------------------- how to change (live URL) */
  const howFaqs = [FAQ.diy, ['What tools do I need?', 'Usually a spanner or pliers for the nut behind the door, and a small screwdriver for the cam screw. Combination locks also need the setting tool or instructions that come with them.'], FAQ.approval];
  P.push({ path: '/guides/how-to-change-letterbox-lock/', lang: 'en', crumbs: crumbs('How to change a letterbox lock', '/guides/how-to-change-letterbox-lock/'), faqs: howFaqs,
    title: 'How to Change a Letterbox Lock | Step-by-Step Guide',
    description: `How to change a letterbox lock yourself: tools, removing the old lock, setting the cam direction and testing. Or have it supplied and fitted from S$${R.low}.`,
    h1: 'How to change a letterbox lock',
    body: `${head('How to change a letterbox lock', 'If the box is open and you have the right lock, it is a short job. These are the steps, including the one most people get wrong.', "Hi, I'd like a letterbox lock supplied and installed. I'll send a photo of the mailbox front.")}
${section({ narrow: true, h2: 'Before you start', body: '<ul class="ticks"><li>The letterbox must be open. If it is locked, see <a href="/lost-letterbox-key/">lost letterbox key</a>.</li><li>A replacement lock with the right body length and cam (see <a href="/guides/letterbox-lock-cam-size/">cam size</a>).</li><li>A spanner or pliers, and a small screwdriver.</li></ul>' })}
${section({ tone: 'soft', h2: 'Steps', body: `<ol class="list">
<li><strong>Open the letterbox</strong> and look at the back of the lock.</li>
<li><strong>Remove the cam:</strong> undo the screw or nut holding the flat bar, and keep it for comparison.</li>
<li><strong>Remove the nut</strong> behind the door and slide the old lock out from the front.</li>
<li><strong>Fit the new lock</strong> from the front and tighten the nut behind it. It should sit flush and not turn in the hole.</li>
<li><strong>Set the cam direction</strong> so it swings behind the frame when locked. <a href="/guides/clockwise-or-anticlockwise-letterbox-lock/">How to tell the direction</a>.</li>
<li><strong>Test with the door open</strong>, then closed, several times before you rely on it. For combination locks, set and test your code with the door open.</li></ol>` })}
${section({ narrow: true, h2: 'Prefer it done for you?', body: `<p>We supply and fit the lock, set your code with you, and test it. ${esc(CLAIMS.warranty.text)}. ${esc(CLAIMS.noFitNoFee.text)}.</p>${ctaGroup()}` })}
${section({ tone: 'soft', h2: 'Changing a lock: questions', body: faqList(howFaqs), narrow: true })}
${section({ body: related([['Cam size: 16mm or 20mm?', '/guides/letterbox-lock-cam-size/'], ['Clockwise or anti-clockwise?', '/guides/clockwise-or-anticlockwise-letterbox-lock/'], ['Installation service', '/letterbox-lock-installation/'], ['All locks & prices', '/products/']]) })}` });

  return P;
}
