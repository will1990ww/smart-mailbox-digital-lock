# QA Checklist

## Automated (`npm test`): result at handover
`✓ 60 pages checked · 0 error(s) · 1 warning(s)`. The warning is only the gallery and product photos, which come from your current site (step 1 in `START-HERE.md`).

Browser test (Chromium, desktop 1440 and mobile 390): all 59 sitemap pages load with **0 JavaScript errors**.
- Header theme switches correctly over light and dark panels, and turns solid over content.
- Filters, Add to order, toast, drawer (Esc closes) and MRT search all work.
- Configurator: deep link `?model=P4`, saved cart, quiz → select, lost-key authorisation required, postal validation (rejects `99`, accepts `52` and `520123`).
- WhatsApp message carries only the 2-digit sector, never the block, unit or full postcode (verified EN + ZH).
- Example estimate (verified): 1×P2 + 1×P8 + 4×P4, lost key, urgent = S$365 − 5% (S$18.25) + S$150 + S$10 = **S$506.75**.

## Manual before launch
- [ ] iPhone Safari + Android Chrome: home, order, product page, menu
- [ ] Real photos appear on cards, the gallery and the configurator
- [ ] Prices confirmed (owner)
- [ ] Chinese proofread (native speaker)
- [ ] Lighthouse mobile: Performance ≥ 90, Accessibility ≥ 95, SEO 100
- [ ] Google Rich Results Test on `/products/p2-battery-free-combination/` (Product) and `/` (Locksmith)
