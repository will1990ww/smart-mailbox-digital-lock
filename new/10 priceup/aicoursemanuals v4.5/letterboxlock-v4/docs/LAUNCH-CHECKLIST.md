# Launch checklist (`npm run launch-check` shows open items)

## A. Business facts: approved by owner
- [x] **Registered name: Letterbox Locksmith Service · UEN 53231990A** (December 2026)
- [x] **Prices (December 2026): P1 S$75 · P2 S$75 · P3 S$80 · P4 S$85 · P5 S$85 · P6 S$90 · P7 S$90 · P8 S$100 · P9 S$120**, incl. installation
- [x] Extras: lost key / locked +S$25 per unit · jammed from S$25 · urgent +S$10 · no call-out fee · bulk 5% / 10% / quote from 20
- [x] Phone/WhatsApp +65 8341 7888 · open 24 hours · islandwide
- [x] Pay after it works · no fit, no fee · 1-year warranty · 15–30 min · payment methods · ID sighted · since 2015 · letterbox-only
- [x] Reviews: Google 5.0 from 47, Carousell 4.99 from 120

## B. Keep it consistent everywhere
- [ ] **Update prices on Carousell listings and your Google Business Profile products** to the new list, so buyers and Google see the same numbers
- [ ] Google Business Profile name = "Letterbox Locksmith Service"; website link → `https://www.letterboxlock.sg/`
- [ ] Carousell, Facebook, WhatsApp Business: same name and phone
- [ ] Confirm UEN 53231990A and the name spelling on ACRA BizFile

## C. Content review
- [ ] Chinese text proofread by a native speaker
- [ ] Guides, Terms, Privacy and Warranty wording match how you work (not legal advice)

## D. Photos (`docs/ASSET-GUIDE.md`)
- [ ] Replace the 9 product photos; add real job photos (projects/)

## E. GitHub, Cloudflare and domain (`docs/DEPLOY-CLOUDFLARE.md`)
- [ ] Branch → pull request → CI green · commit `package-lock.json` after `npm install`
- [ ] Cloudflare project `letterboxlock-sg` (build: `npm install --no-audit --no-fund && npm run verify`)
- [ ] Preview checked on a phone (prices, header name, WhatsApp, Call, quote form EN and 中文) → merge → domain → GitHub Pages unpublished

## F. Search and analytics
- [ ] Search Console + Bing: submit `/sitemap.xml`; request indexing of `/`, `/products/`, `/letterbox-lock-price/`, `/zh/`
- [ ] Optional GA4 (`GA4_ID` build variable)
