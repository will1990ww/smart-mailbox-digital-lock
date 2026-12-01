/* Letterbox Lock Singapore — app.js
   Classic deferred script (works from file:// and any host). No dependencies.
   Every feature checks for its elements, so the same file runs on all pages. */
(function () {
  'use strict';
  var D = window.LL_DATA, PR = window.LLPricing;
  if (!D || !PR) return;
  var LANG = (document.documentElement.lang || 'en').indexOf('zh') === 0 ? 'zh' : 'en';
  var S = D.strings[LANG];
  var P = D.pricing;
  var byId = {};
  D.products.forEach(function (p) { byId[p.id] = p; });
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var STORE = 'llsg-order-v3';
  var pname = function (id) { return LANG === 'zh' && byId[id].zh ? byId[id].zh : byId[id].name; };
  var clabel = function (k) { return (D.colours[k] && D.colours[k].label) || k; };

  /* graceful fallback if a product/gallery photo is missing */
  var PH = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><rect width="400" height="400" fill="#eef2f7"/><rect x="130" y="90" width="140" height="220" rx="14" fill="#fff" stroke="#94a3b8" stroke-width="6"/><rect x="155" y="125" width="90" height="12" rx="6" fill="#cbd5e1"/><circle cx="200" cy="220" r="26" fill="none" stroke="#1d4ed8" stroke-width="8"/><rect x="194" y="220" width="12" height="34" rx="5" fill="#1d4ed8"/></svg>');
  function fixImg(img) { if (img.dataset.ph) return; img.dataset.ph = '1'; img.src = PH; img.classList.add('img-missing'); }
  $$('main img').forEach(function (img) {
    if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) fixImg(img);
    img.addEventListener('error', function () { fixImg(img); });
  });

  /* analytics -> GTM/GA4 dataLayer, if installed */
  window.dataLayer = window.dataLayer || [];
  function track(ev, extra) { var o = { event: ev }; for (var k in extra) o[k] = extra[k]; window.dataLayer.push(o); }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-ev]');
    if (a) track(a.getAttribute('data-ev'), { link_url: a.href || '' });
  });

  /* toast */
  var toastT;
  function toast(msg, href) {
    var t = $('#toast'); if (!t) return;
    t.innerHTML = '';
    t.appendChild(document.createTextNode(msg + ' '));
    if (href) { var a = document.createElement('a'); a.href = href; a.textContent = S.viewOrder; t.appendChild(a); }
    t.hidden = false; clearTimeout(toastT);
    toastT = setTimeout(function () { t.hidden = true; }, 3500);
  }

  /* mobile menu */
  var menu = $('.menu'), nav = $('#primary-nav');
  if (menu && nav) {
    var close = function () { nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); };
    menu.addEventListener('click', function () {
      var open = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', String(open));
    });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  }

  /* product filters */
  $$('[data-filter]').forEach(function (btn, _, all) {
    btn.addEventListener('click', function () {
      var f = btn.getAttribute('data-filter'), grid = btn.closest('section').querySelector('[data-product-grid]'), n = 0;
      all.forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
      $$('.prod[id]', grid).forEach(function (card) {
        var cats = card.getAttribute('data-cats').split(' ');
        var show = f === 'all' || (f === 'nobattery' ? card.getAttribute('data-power') === 'none' : cats.indexOf(f) > -1);
        card.hidden = !show; if (show) n++;
      });
      var st = $('[data-filter-status]'); if (st) st.textContent = S.showing.replace('{n}', n);
      track('filter_products', { filter: f });
    });
  });

  /* compare: max 3 */
  $$('[data-compare-root]').forEach(function (root) {
    var boxes = $$('[data-compare]', root), note = $('[data-compare-note]', root);
    var apply = function () {
      var picked = boxes.filter(function (b) { return b.checked; }).map(function (b) { return b.getAttribute('data-compare'); });
      $$('tbody tr', root).forEach(function (tr) { tr.hidden = picked.length > 0 && picked.indexOf(tr.getAttribute('data-row')) < 0; });
      boxes.forEach(function (b) { b.disabled = !b.checked && picked.length >= 3; });
      note.textContent = picked.length ? S.comparing.replace('{list}', picked.join(', ')) : S.cmpDefault;
    };
    boxes.forEach(function (b) { b.addEventListener('change', apply); });
    var r = $('[data-compare-reset]', root);
    if (r) r.addEventListener('click', function () { boxes.forEach(function (b) { b.checked = false; }); apply(); });
  });

  /* order list (persisted in this browser only) */
  var list = [];
  try { list = JSON.parse(localStorage.getItem(STORE) || '[]').filter(function (l) { return byId[l.id]; }); } catch (e) { list = []; }
  var save = function () { try { localStorage.setItem(STORE, JSON.stringify(list)); } catch (e) { /* private mode */ } };
  var orderHref = ($('.sm-order') || {}).href || '#order';
  function updateCount() {
    var n = list.reduce(function (s, l) { return s + l.qty; }, 0);
    $$('[data-order-count]').forEach(function (b) { b.textContent = n; b.hidden = n === 0; });
  }

  var form = $('#quoteForm');
  $$('[data-add]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var id = btn.getAttribute('data-add');
      var sel = btn.parentNode.querySelector('[data-card-colour]');
      var colour = sel ? sel.value : byId[id].colours[0];
      var hit = list.filter(function (l) { return l.id === id && l.colour === colour; })[0];
      if (hit) hit.qty = PR.clampQty(hit.qty + 1, P); else list.push({ id: id, colour: colour, qty: 1 });
      save(); updateCount();
      var old = btn.textContent; btn.textContent = S.added; btn.classList.add('added');
      setTimeout(function () { btn.textContent = old; btn.classList.remove('added'); }, 1400);
      if (form) { setMode('multi'); } else { toast(S.toast, orderHref); }
      track('add_to_order', { item_id: id, colour: colour });
    });
  });
  updateCount();

  /* lightbox */
  var dlg = $('#lightbox');
  $$('.cell').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (dlg && typeof dlg.showModal === 'function') {
        var img = $('#lightboxImg');
        img.src = btn.getAttribute('data-src'); img.alt = btn.querySelector('img').alt;
        $('#lightboxCap').textContent = btn.getAttribute('data-cap');
        dlg.showModal();
      } else { window.open(btn.getAttribute('data-src'), '_blank'); }
    });
  });
  if (dlg) dlg.addEventListener('click', function (e) { if (e.target === dlg || e.target.closest('[data-close]')) dlg.close(); });

  /* MRT / LRT search */
  var mIn = $('#mrtSearch'), mOut = $('#mrtResult'), mT;
  var norm = function (s) { return s.toLowerCase().replace(/[^a-z0-9]/g, ''); };
  if (mIn) mIn.addEventListener('input', function () {
    clearTimeout(mT);
    mT = setTimeout(function () {
      var q = norm(mIn.value), lines = [];
      $$('.mrt-stations span').forEach(function (s) { s.classList.remove('hit'); });
      if (q.length < 2) { mOut.textContent = ''; return; }
      $$('.mrt-line').forEach(function (d) {
        var hit = false;
        $$('.mrt-stations span', d).forEach(function (s) {
          if (norm(s.firstChild.textContent).indexOf(q) > -1) { s.classList.add('hit'); hit = true; }
        });
        d.open = hit;
        if (hit) lines.push(d.querySelector('summary').childNodes[1].textContent.trim());
      });
      mOut.textContent = lines.length ? S.mrtHit.replace('{lines}', lines.join(', ')) : S.mrtMiss;
    }, 150);
  });

  if (!form) return;

  /* ---------------- order form ---------------- */
  var qProduct = $('#qProduct'), qColour = $('#qColour'), qQty = $('#qQty'), qAccess = $('#qAccess');
  var postal = $('#qPostal'), auth = $('#qAuth');
  function mode() { var r = form.querySelector('input[name="mode"]:checked'); return r ? r.value : 'single'; }
  function setMode(m) {
    $$('input[name="mode"]', form).forEach(function (r) { r.checked = r.value === m; });
    $('#singlePane').hidden = m !== 'single';
    $('#multiPane').hidden = m !== 'multi';
    render();
  }
  $$('input[name="mode"]', form).forEach(function (r) { r.addEventListener('change', function () { setMode(r.value); }); });

  function syncColours() {
    var p = byId[qProduct.value];
    qColour.innerHTML = '';
    p.colours.forEach(function (k) { qColour.appendChild(new Option(clabel(k), k)); });
    qColour.disabled = p.colours.length === 1;
  }
  qProduct.addEventListener('change', function () { syncColours(); render(); });

  function lines() {
    return mode() === 'single' ? [{ id: qProduct.value, colour: qColour.value, qty: qQty.value }] : list;
  }
  function current() {
    var sch = form.querySelector('input[name="schedule"]:checked');
    return PR.quote(lines(), { access: qAccess.value, schedule: sch ? sch.value : 'STANDARD' }, P, D.products);
  }

  function renderList() {
    var ul = $('#listLines'); ul.innerHTML = '';
    list.forEach(function (l, i) {
      var li = document.createElement('li'), p = byId[l.id];
      var info = document.createElement('span');
      info.innerHTML = '<b></b> <span></span><br><small></small>';
      info.querySelector('b').textContent = p.id; info.querySelector('span').textContent = pname(p.id);
      info.querySelector('small').textContent = clabel(l.colour) + ' · ' + PR.money(p.price);
      var q = document.createElement('input');
      q.type = 'number'; q.min = P.quantity.min; q.max = P.quantity.max; q.value = l.qty; q.inputMode = 'numeric';
      q.setAttribute('aria-label', S.qtyOf + ' ' + pname(p.id));
      q.addEventListener('change', function () { l.qty = PR.clampQty(q.value, P); q.value = l.qty; save(); updateCount(); render(); });
      var x = document.createElement('button'); x.type = 'button'; x.textContent = '×';
      x.setAttribute('aria-label', S.remove + ' ' + pname(p.id));
      x.addEventListener('click', function () { list.splice(i, 1); save(); updateCount(); render(); });
      li.appendChild(info); li.appendChild(q); li.appendChild(x); ul.appendChild(li);
    });
    $('#listEmpty').hidden = list.length > 0;
  }

  function render() {
    renderList();
    var q = current(), bd = $('#breakdown');
    $('#authGroup').hidden = !q.needsAuth;
    if (!q.units) { bd.innerHTML = ''; return; }
    var rows = [[S.bdLocks.replace('{n}', q.units), PR.money(q.locks)]];
    if (q.discount) rows.push([S.bdDiscount.replace('{pct}', Math.round(q.tier.rate * 100)), '−' + PR.money(q.discount), 'disc']);
    if (q.accessFee) rows.push([S.bdOpening.replace('{n}', q.units), PR.money(q.accessFee)]);
    if (q.urgent) rows.push([S.bdUrgent, PR.money(q.urgent)]);
    rows.push([q.needsSurvey ? S.bdIndicative : S.bdTotal, PR.money(q.total), 'tot']);
    var t = document.createElement('table');
    rows.forEach(function (r) {
      var tr = t.insertRow(); if (r[2]) tr.className = r[2];
      tr.insertCell().textContent = r[0]; tr.insertCell().textContent = r[1];
    });
    bd.innerHTML = ''; bd.appendChild(t);
    var n = document.createElement('p'); n.className = 'bd-note';
    n.textContent = q.needsSurvey ? S.bdSurvey : S.bdNote; bd.appendChild(n);
  }
  form.addEventListener('input', render);
  form.addEventListener('change', render);
  $('#listClear').addEventListener('click', function () { list = []; save(); updateCount(); render(); });

  function setErr(input, el, msg) { input.setAttribute('aria-invalid', String(!!msg)); $(el).textContent = msg || ''; }

  /* copy block & unit (kept out of the URL on purpose) */
  var copyBtn = $('#copyDetails');
  if (copyBtn) copyBtn.addEventListener('click', function () {
    var b = $('#qBlock').value.trim(), u = $('#qUnit').value.trim(), pc = postal.value.trim();
    var txt = [b && (S.blk + ' ' + b), u && (S.unt + ' #' + u.replace(/^#/, '')), pc && (S.pc + ' ' + pc)].filter(Boolean).join(', ');
    var st = $('#formStatus');
    if (!txt) { st.textContent = S.copyEmpty; return; }
    var done = function () { st.className = 'form-status'; st.textContent = S.copied; };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(txt).then(done, function () { fallback(); });
    else fallback();
    function fallback() { var ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); done(); } catch (e) { st.textContent = txt; } ta.remove(); }
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var q = current(), st = $('#formStatus'), bad = null;
    st.className = 'form-status';
    if (!q.units) { st.textContent = S.errEmpty; st.className += ' err'; return; }
    var sector = PR.postalSector(postal.value);
    setErr(postal, '#err-postal', sector ? '' : S.errPostal); if (!sector) bad = postal;
    if (q.needsAuth && !auth.checked) { setErr(auth, '#err-auth', S.errAuth); bad = bad || auth; } else setErr(auth, '#err-auth', '');
    if (bad) { bad.focus(); st.textContent = S.errFix; st.className += ' err'; return; }
    var acc = qAccess.options[qAccess.selectedIndex].text;
    var sch = form.querySelector('input[name="schedule"]:checked').closest('label').querySelector('b').textContent;
    var msg = [S.waHello]
      .concat(q.lines.map(function (l) { return '• ' + l.qty + ' × ' + l.id + ' ' + pname(l.id) + ' (' + clabel(l.colour) + ') @ ' + PR.money(byId[l.id].price); }))
      .concat([S.waMailbox + ' ' + acc, S.waTiming + ' ' + sch, S.waSector + ' ' + sector,
        q.discount ? S.waDiscount + ' −' + PR.money(q.discount) : '',
        S.waEstimate + ' ' + PR.money(q.total) + (q.needsSurvey ? ' ' + S.waSurvey : ''), S.waBye])
      .filter(Boolean).join('\n');
    var url = 'https://wa.me/' + D.phone + '?text=' + encodeURIComponent(msg);
    track('generate_lead', { value: q.total, currency: 'SGD', units: q.units });
    var w = window.open(url, '_blank');
    if (w) { try { w.opener = null; } catch (err) { /* ignore */ } } else { location.href = url; }
    st.textContent = S.sent;
  });

  syncColours();
  setMode(list.length ? 'multi' : 'single');
  if (location.hash === '#order' && list.length) setMode('multi');
})();
