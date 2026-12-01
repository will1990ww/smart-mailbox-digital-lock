import { html, icon } from '../lib/html.mjs';
import * as C from '../lib/components.mjs';
import { breadcrumbSchema, faqSchema } from '../lib/layout.mjs';

export function homeBody(c) {
  const t = c.t, b = c.site.business, p = c.site.pricing, zh = c.zh;
  const cr = c.rv.carousell;
  return html`
<section class="hero">
  <div class="wrap hero-grid">
    <div class="hero-copy">
      <p class="label">${icon('check')} ${zh ? '新加坡专门的信箱锁供应、安装与维修专家' : "Singapore's dedicated letterbox lock provider, installer & specialist"}</p>
      <h1>${zh ? html`信箱锁安装与更换 <span>新加坡全岛服务</span>` : html`Letterbox Lock Installation &amp; Replacement <span>in Singapore</span>`}</h1>
      <p class="lead">${zh ? html`我们供应并安装信箱锁 — 数码触控密码、免电池密码与传统钥匙款。传一张照片，我们以书面确认型号与价格，安装后传影片给您。<strong>确认后才付款。</strong>`
        : html`We supply and install letterbox locks — digital touch-PIN, no-battery combination and traditional keyed — for HDB, BTO, condo and landed mailboxes. Send one photo, we confirm the model and price in writing, fit it, then send you a video. <strong>You pay only after you confirm.</strong>`}</p>
      <div class="hero-actions">
        <a class="btn btn-green btn-lg" href="${c.wa(c.msg.quote)}" target="_blank" rel="noopener" data-ev="wa_hero">${icon('wa')} ${zh ? 'WhatsApp 传照片报价' : 'Send a photo on WhatsApp'}</a>
        <a class="btn btn-dark btn-lg" href="#products" data-ev="see_products">${icon('lock')} ${zh ? '查看全部 9 款与价格' : 'See all 9 locks & prices'}</a>
      </div>
      <ul class="proof">
        <li>${icon('check')} ${zh ? '含安装，S$50 起' : `Installation included, from S$${p.from}`}</li>
        <li>${icon('check')} ${zh ? '9 款中 7 款免电池' : '7 of 9 models need no battery'}</li>
        <li>${icon('check')} ${zh ? '看到运作后才付款' : 'Pay after you see it working'}</li>
        <li><a class="proof-rating" href="${b.carousellUrl}" target="_blank" rel="noopener">${icon('star')} ${cr.rating} · ${cr.count} ${zh ? '则 Carousell 评价' : 'Carousell reviews'}</a></li>
      </ul>
    </div>
    <div class="hero-side">
      <div class="urgent-card">
        <p class="urgent-h">${icon('bolt')} ${zh ? '钥匙遗失或锁卡住？' : 'Lost key or jammed lock?'}</p>
        <p>${zh ? '传一张信箱门照片与您的邮区号码。无论白天或深夜，出发前提供书面价格。' : 'Send one photo of the mailbox door and your postal sector. We reply with a written price before we travel — day or night.'}</p>
        <div class="urgent-btns">
          <a class="btn btn-green" href="${c.wa(c.msg.urgent)}" target="_blank" rel="noopener" data-ev="wa_urgent">${icon('wa')} ${zh ? 'WhatsApp 传照片' : 'WhatsApp a photo'}</a>
          <a class="btn btn-ghost-light" href="tel:${b.phoneE164}" data-ev="call_urgent">${icon('phone')} ${b.phoneDisplay}</a>
        </div>
        <p class="urgent-note">${zh ? '全年无休，24 小时营业。紧急安装加 S$10，出发前书面列明。没有夜间费率，也没有紧急加成。' : 'Open 24 hours, every day of the year. Urgent installation adds S$10, stated in writing before we travel. No night rate, no emergency multiplier.'}</p>
      </div>
      <div class="guarantee-card">
        <p class="guar-badge">${icon('shield')} ${zh ? '装不上，不收费' : 'No fit, no fee'}</p>
        <p>${zh ? '若我们依您的照片确认了型号，到场却装不上，您完全不必付费。' : 'If we confirm a model from your photo and it does not fit when we arrive, you pay nothing at all.'}</p>
        <ul class="guar-list">${(zh ? ['不收出勤费', '不收上门费', '不收车马费'] : ['No attendance fee', 'No call-out charge', 'No transport charge']).map(x => html`<li>${icon('check')} ${x}</li>`)}</ul>
      </div>
    </div>
  </div>
</section>

<section class="trustbar" aria-label="${zh ? '我们的承诺' : 'Our promises'}"><div class="wrap trustgrid">
  <div>${icon('lock')}<b>${zh ? '只做信箱锁' : 'Letterbox only'}</b><span>${zh ? '专门店，不是一般锁匠' : 'a specialist, not a general locksmith'}</span></div>
  <div>${icon('tag')}<b>S$${p.from}</b><span>${zh ? '锁加安装，价格起' : 'lock + installation, from'}</span></div>
  <div>${icon('clock')}<b>${zh ? '24 小时' : '24 hours'}</b><span>${zh ? '全年无休' : 'every day of the year'}</span></div>
  <div>${icon('video')}<b>${zh ? '最后付款' : 'Pay last'}</b><span>${zh ? '影片确认后才付' : 'after video confirmation'}</span></div>
</div></section>

<section class="section" id="products" aria-labelledby="products-h"><div class="wrap">
  <p class="eyebrow">${zh ? '全部型号与价格' : 'All lock models & prices'}</p>
  <div class="section-head"><div>
    <h2 id="products-h">${zh ? '全部 9 款信箱锁 — 已含安装' : 'All 9 letterbox locks — installation included'}</h2>
    <p class="section-intro">${zh ? '数码触控密码、免电池密码与传统钥匙款。每个价格皆包含锁具与专业安装 — 绝不另外收取安装费。' : 'Digital touch-PIN, no-battery combination and traditional keyed. Every price covers the lock and professional installation — fitting is never billed separately.'}</p>
  </div></div>
  ${C.productGrid(c)}
</div></section>

<section class="section section-white" id="costs" aria-labelledby="costs-h"><div class="wrap">
  <p class="eyebrow">${zh ? '比较与费用' : 'Compare & what it costs'}</p>
  <h2 id="costs-h">${zh ? '并排比较，实际安装价格' : 'Letterbox lock replacement cost, side by side'}</h2>
  <p class="section-intro">${zh ? '一张表，一个数字。您看到的价格就是锁具加安装。' : 'One table, one number. The figure you see is the lock plus installation — nothing is added for fitting.'}</p>
  ${C.compare(c)}
  ${C.costs(c)}
</div></section>

<section class="section" id="how" aria-labelledby="how-h"><div class="wrap">
  <p class="eyebrow">${zh ? '服务流程' : 'How it works'}</p>
  ${C.how(c)}
</div></section>

<section class="section section-white" id="why" aria-labelledby="why-h"><div class="wrap">
  <p class="eyebrow">${t.whyEyebrow}</p><h2 id="why-h">${t.whyH}</h2>
  ${C.why(c)}
</div></section>

<section class="section" id="reviews" aria-labelledby="reviews-h"><div class="wrap">
  ${C.reviews(c)}
</div></section>

<section class="section section-white" id="gallery" aria-labelledby="gallery-h"><div class="wrap">
  <p class="eyebrow">${t.galleryEyebrow}</p><h2 id="gallery-h">${t.galleryH}</h2><p class="section-intro">${t.galleryIntro}</p>
  ${C.gallery(c)}
</div></section>

<section class="section partner-sec" id="partners" aria-labelledby="partners-h"><div class="wrap">
  <p class="eyebrow">${t.partnersEyebrow}</p><h2 id="partners-h">${t.partnersH}</h2><p class="section-intro">${t.partnersIntro}</p>
  ${C.partners(c)}
</div></section>

<section class="section section-dark" id="group" aria-labelledby="group-h"><div class="wrap">
  ${C.group(c)}
</div></section>

<section class="section" id="areas" aria-labelledby="areas-h"><div class="wrap">
  <p class="eyebrow">${t.areasEyebrow}</p><h2 id="areas-h">${t.areasH}</h2><p class="section-intro">${t.areasIntro}</p>
  ${C.areas(c)}
</div></section>

<section class="section section-white" id="order" aria-labelledby="order-h"><div class="wrap">
  ${C.order(c)}
</div></section>

<section class="section" id="faq" aria-labelledby="faq-h"><div class="wrap faq">
  <p class="eyebrow">${t.faqEyebrow}</p><h2 id="faq-h">${t.faqH}</h2>
  ${C.faq(c, c.site.homeFaq)}
</div></section>`;
}

export function homeSchema(c) {
  const b = c.site.business, p = c.site.pricing, U = b.url;
  const hours = { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '00:00', closes: '23:59' };
  const business = {
    '@type': 'Locksmith', '@id': U + '#business', name: b.name,
    alternateName: ['Letterbox Lock SG', 'Mailbox Lock Singapore', '信箱锁新加坡'],
    url: U, telephone: b.phoneE164, image: U + 'assets/img/og-cover.jpg', logo: U + 'assets/img/logo-512.png',
    priceRange: `S$${p.from}–S$${p.to}`, currenciesAccepted: 'SGD', paymentAccepted: 'PayNow, Bank transfer, Cash',
    description: 'Dedicated letterbox and mailbox lock specialist in Singapore, open 24 hours. Supply and installation of digital touch-PIN, battery-free combination and keyed letterbox locks for HDB, BTO, condo, landed and commercial mailboxes, from S$50 installed.',
    slogan: 'Letterbox locks are all we do.',
    address: { '@type': 'PostalAddress', addressLocality: 'Singapore', addressCountry: 'SG' },
    areaServed: { '@type': 'Country', name: 'Singapore' },
    openingHoursSpecification: [hours], knowsLanguage: ['en', 'zh'],
    sameAs: b.sameAs.filter(Boolean),
    contactPoint: [{ '@type': 'ContactPoint', telephone: b.phoneE164, contactType: 'customer service', areaServed: 'SG', availableLanguage: ['English', 'Chinese'], hoursAvailable: hours }],
    hasOfferCatalog: {
      '@type': 'OfferCatalog', name: 'Letterbox locks — supply and installation',
      itemListElement: c.site.products.map(x => ({
        '@type': 'Offer', priceCurrency: 'SGD', price: String(x.price), availability: 'https://schema.org/InStock', url: `${U}products/#${x.id}`,
        itemOffered: { '@type': 'Product', name: `${x.name} (supply + installation)`, sku: x.id, image: U + x.img, category: 'Letterbox lock', color: x.colours.map(k => c.site.colours[k].label).join(', ') },
      })),
    },
  };
  if (b.uen) business.taxID = b.uen;
  if (b.email) business.email = b.email;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      business,
      { '@type': 'WebSite', '@id': U + '#website', url: U, name: b.name, inLanguage: ['en-SG', 'zh-SG'], publisher: { '@id': U + '#business' } },
      { '@type': 'WebPage', '@id': U + c.path + '#webpage', url: U + c.path, name: 'Letterbox Lock Installation & Replacement in Singapore', inLanguage: c.t.lang, dateModified: c.today, isPartOf: { '@id': U + '#website' }, about: { '@id': U + '#business' }, primaryImageOfPage: U + 'assets/img/og-cover.jpg' },
      { '@type': 'Service', '@id': U + '#service', name: 'Letterbox lock installation and replacement (24 hours)', serviceType: 'Letterbox lock replacement, digital letterbox lock installation, lost letterbox key opening', provider: { '@id': U + '#business' }, areaServed: { '@type': 'Country', name: 'Singapore' }, hoursAvailable: hours, offers: { '@type': 'AggregateOffer', priceCurrency: 'SGD', lowPrice: String(p.from), highPrice: String(p.to), offerCount: String(c.site.products.length) } },
      faqSchema(C.faqItems(c, c.site.homeFaq)),
    ],
  };
}
export { breadcrumbSchema };
