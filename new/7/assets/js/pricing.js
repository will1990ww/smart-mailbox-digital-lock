/* Letterbox Lock Singapore — pricing engine (pure, no DOM).
   Classic script so it works from file:// as well as on a server.
   Exposes globalThis.LLPricing; unit-tested in tests/pricing.test.mjs. */
(function (root) {
  'use strict';
  function round2(n) { return Math.round(n * 100) / 100; }
  function clampQty(v, P) {
    var n = parseInt(v, 10);
    if (!isFinite(n)) n = P.quantity.min;
    return Math.min(P.quantity.max, Math.max(P.quantity.min, n));
  }
  /** lines: [{id, qty}] ; opts: {access, schedule} */
  function quote(lines, opts, P, products) {
    var byId = {};
    products.forEach(function (p) { byId[p.id] = p; });
    var clean = lines.filter(function (l) { return byId[l.id]; })
      .map(function (l) { return { id: l.id, colour: l.colour, qty: clampQty(l.qty, P) }; });
    var units = clean.reduce(function (s, l) { return s + l.qty; }, 0);
    var locks = clean.reduce(function (s, l) { return s + byId[l.id].price * l.qty; }, 0);
    var tier = null;
    for (var i = 0; i < P.tiers.length; i++) { if (units >= P.tiers[i].minQty) { tier = P.tiers[i]; break; } }
    var discount = tier && tier.rate ? round2(locks * tier.rate) : 0;
    var acc = P.accessFees[opts.access] || P.accessFees.OPEN_WITH_KEY;
    var access = acc.perUnit * units;
    var sched = P.scheduling[opts.schedule] || P.scheduling.STANDARD;
    var urgent = units ? sched.perJob : 0;
    return {
      lines: clean, units: units, locks: locks, tier: tier, discount: discount,
      accessFee: access, needsAuth: !!acc.needsAuth, urgent: urgent,
      total: round2(locks - discount + access + urgent),
      needsSurvey: !!(tier && tier.rate === null)
    };
  }
  /** Singapore postal: 6 digits or a 2-digit sector, sectors 01–82. Returns sector or null. */
  function postalSector(v) {
    var d = String(v || '').replace(/\D/g, '');
    if (!/^(\d{2}|\d{6})$/.test(d)) return null;
    var s = d.slice(0, 2), n = +s;
    return n >= 1 && n <= 82 ? s : null;
  }
  function money(n) { return 'S$' + (n % 1 ? n.toFixed(2) : String(n)); }
  root.LLPricing = { quote: quote, postalSector: postalSector, clampQty: clampQty, money: money };
})(typeof window !== 'undefined' ? window : globalThis);
