#!/usr/bin/env python3
"""
Browser QA for the built site (Playwright + Chromium). Serves dist/ with tools/serve.mjs, which imitates
Cloudflare (_redirects, _headers, trailing slash, 404). Usage:
  python3 tests/browser/e2e.py              # serves dist/ on a free port
  python3 tests/browser/e2e.py http://...   # test an already-running server
Needs: pip install playwright && playwright install chromium
"""
import sys, os, re, glob, json, socket, time, atexit, subprocess, urllib.request, urllib.error, urllib.parse

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
results = []


def ok(name, cond, detail=''):
    results.append(('PASS' if cond else 'FAIL', name, detail))


def serve():
    """Start tools/serve.mjs on a free port and wait until it answers."""
    s = socket.socket(); s.bind(('127.0.0.1', 0)); port = s.getsockname()[1]; s.close()
    proc = subprocess.Popen(['node', os.path.join(ROOT, 'tools', 'serve.mjs'), str(port)], cwd=ROOT, stdout=subprocess.DEVNULL)
    atexit.register(proc.terminate)
    for _ in range(50):
        try:
            socket.create_connection(('127.0.0.1', port), timeout=0.2).close(); break
        except OSError:
            time.sleep(0.1)
    return f'http://127.0.0.1:{port}'


BASE = sys.argv[1].rstrip('/') if len(sys.argv) > 1 else serve()
SITEMAP = open(os.path.join(ROOT, 'dist', 'sitemap.xml'), encoding='utf8').read()
PATHS = [urllib.parse.urlparse(u).path for u in re.findall(r'<loc>([^<]+)</loc>', SITEMAP)]
BRAND = 'Letterbox Locksmith Service'
# Prices come from the built quote page, so this test follows src/data/catalog.mjs automatically.
CFG = json.loads(re.search(r'data-quote-config>([^<]+)<', open(os.path.join(ROOT, 'dist', 'quote', 'index.html'), encoding='utf8').read()).group(1))


def money(v):
    return 'S$' + (f'{v:.2f}' if v % 1 else f'{int(v)}')


P8, EX = CFG['prices']['P8'], CFG['extras']
EXPECT = 5 * P8 * 0.95 + 5 * EX['lostKeyPerUnit'] + EX['urgentPerVisit']

from playwright.sync_api import sync_playwright  # noqa: E402


def chromium(p):
    exe = glob.glob('/opt/pw-browsers/chromium-current/*/chrome')
    return p.chromium.launch(executable_path=exe[0]) if exe else p.chromium.launch()


with sync_playwright() as p:
    br = chromium(p)

    # 1. Every page at phone, tablet and desktop widths: console errors, overflow, broken images
    for w, h, label in [(360, 780, 'mobile 360'), (768, 1024, 'tablet 768'), (1366, 900, 'desktop 1366')]:
        ctx = br.new_context(viewport={'width': w, 'height': h}, is_mobile=w < 700)
        pg = ctx.new_page(); errors, overflow, broken = [], [], []
        pg.on('console', lambda m: m.type == 'error' and errors.append(m.text))
        pg.on('pageerror', lambda e: errors.append(str(e)))
        for path in PATHS:
            pg.goto(BASE + path, wait_until='load')
            extra = pg.evaluate('document.documentElement.scrollWidth - innerWidth')
            if extra > 0: overflow.append(f'{path} (+{extra}px)')
            bad = pg.evaluate("[...document.images].filter(i => i.complete && i.naturalWidth === 0).map(i => i.src)")
            broken += [f'{path}: {b}' for b in bad]
        ok(f'{label}: no console errors on {len(PATHS)} pages', not errors, '; '.join(errors[:3]))
        ok(f'{label}: no horizontal overflow', not overflow, ', '.join(overflow[:5]))
        ok(f'{label}: no broken images', not broken, ', '.join(broken[:3]))
        ctx.close()

    # 2. Header brand: visible, not clipped, no overlapping header items (EN and 中文)
    bad = []
    for w in [320, 360, 390, 480, 600, 700, 800, 899, 900, 1024, 1179, 1180, 1366, 1440, 1600, 1920]:
        ctx = br.new_context(viewport={'width': w, 'height': 800}, is_mobile=w < 700); pg = ctx.new_page()
        for path in ['/', '/zh/']:
            pg.goto(BASE + path)
            r = pg.evaluate("""(() => {
              const s = document.querySelector('.brand strong'), r = s.getBoundingClientRect();
              const els = [...document.querySelectorAll('.site-header .brand, .site-header .nav a, .site-header .bar-actions > *')].filter(e => e.offsetParent).map(e => e.getBoundingClientRect());
              let ov = 0; for (let i = 0; i < els.length; i++) for (let j = i + 1; j < els.length; j++) { const x = els[i], y = els[j];
                if (x.left < y.right - 1 && y.left < x.right - 1 && x.top < y.bottom - 1 && y.top < x.bottom - 1) ov++; }
              return { text: s.textContent, visible: r.width > 0 && r.right <= innerWidth + 0.5, clipped: s.scrollWidth > s.clientWidth + 1, ov };
            })()""")
            if r['text'] != BRAND or not r['visible'] or r['clipped'] or r['ov']: bad.append(f'{w}px {path}: {r}')
        ctx.close()
    ok(f'header shows "{BRAND}" in full, no overlaps, at 16 widths from 320 to 1920 px (EN and 中文)', not bad, '; '.join(bad[:4]))

    # 3. Mobile layout
    ctx = br.new_context(viewport={'width': 390, 'height': 844}, is_mobile=True); pg = ctx.new_page()
    for path in ['/', '/zh/']:
        pg.goto(BASE + path)
        top = pg.evaluate("document.querySelector('.card.product').getBoundingClientRect().top")
        ok(f'mobile {path}: first product card within 1.2 screens', top < 844 * 1.2, f'top={top:.0f}px')
        uen = pg.evaluate("(() => { const e = document.querySelector('.trust-uen'); const r = e.getBoundingClientRect(); return r.width > 0 && r.top < innerHeight * 1.2; })()")
        ok(f'mobile {path}: UEN trust chip visible in the hero', uen)
    bar = pg.evaluate("document.querySelector('.contact-bar').getBoundingClientRect().height")
    pad = pg.evaluate("parseFloat(getComputedStyle(document.body).paddingBottom)")
    ok('mobile: body bottom padding ≥ contact bar height', pad >= bar - 0.5, f'bar {bar}px, padding {pad}px')
    pg.evaluate('window.scrollTo(0, document.body.scrollHeight)')
    gap = pg.evaluate("innerHeight - document.querySelector('.legal').getBoundingClientRect().bottom")
    ok('mobile: last footer line sits above the contact bar', gap >= bar - 1, f'gap {gap:.0f}px vs bar {bar}px')
    tap = pg.evaluate("[...document.querySelectorAll('.btn, .contact-bar a, .filters button, .menu-btn')].filter(e => e.offsetParent && e.getBoundingClientRect().height < 44).map(e => e.className).slice(0, 5)")
    ok('mobile: buttons are at least 44px tall', not tap, ', '.join(tap))
    ctx.close()
    clipped = []
    for w in (360, 390):
        ctx = br.new_context(viewport={'width': w, 'height': 800}, is_mobile=True); pg = ctx.new_page()
        for path in ['/', '/products/', '/quote/', '/lost-letterbox-key/', '/about/', '/zh/', '/zh/products/', '/zh/quote/', '/guides/superglued-letterbox-lock/']:
            pg.goto(BASE + path)
            clipped += [f'{w}px {path}: {t}' for t in pg.evaluate("[...document.querySelectorAll('.btn, .contact-bar a, .filters button, .trust a, .trust-uen > span, .price')].filter(e => e.offsetParent && e.scrollWidth > e.clientWidth + 1).map(e => e.textContent.trim().slice(0, 30))")]
        ctx.close()
    ok('mobile 360/390: no button, chip or price label is cut off', not clipped, '; '.join(clipped[:6]))

    # 4. Menu, filters, keyboard, language switch
    ctx = br.new_context(viewport={'width': 390, 'height': 844}, is_mobile=True); pg = ctx.new_page(); pg.goto(BASE + '/')
    pg.click('.menu-btn'); ok('menu opens', pg.get_attribute('.menu-btn', 'aria-expanded') == 'true' and pg.is_visible('#site-nav a'))
    pg.keyboard.press('Escape')
    ok('menu closes with Escape and returns focus', pg.get_attribute('.menu-btn', 'aria-expanded') == 'false' and pg.evaluate("document.activeElement.classList.contains('menu-btn')"))
    pg.click('button[data-filter="digital"]')
    vis = pg.evaluate("[...document.querySelectorAll('.card.product')].filter(c => !c.hidden).map(c => c.id)")
    ok('filter "Digital" shows only P4 and P7', sorted(vis) == ['P4', 'P7'], str(vis))
    pg.click('button[data-filter="nobattery"]')
    n = pg.evaluate("[...document.querySelectorAll('.card.product')].filter(c => !c.hidden).length")
    ok('filter "No battery" shows 7 locks', n == 7, str(n))
    ctx.close()
    ctx = br.new_context(viewport={'width': 1366, 'height': 900}); pg = ctx.new_page(); pg.goto(BASE + '/')
    pg.keyboard.press('Tab'); ok('first Tab reaches the skip link', pg.evaluate("document.activeElement.classList.contains('skip')"))
    pg.keyboard.press('Tab')
    ok('second Tab reaches the brand link (home)', pg.evaluate("document.activeElement.classList.contains('brand')"))
    style = pg.evaluate("getComputedStyle(document.activeElement).outlineStyle")
    ok('focused element has a visible outline', style not in ('none', ''), style)
    pg.goto(BASE + '/'); pg.keyboard.press('Tab'); pg.keyboard.press('Enter')
    ok('skip link moves focus to main', pg.evaluate("document.activeElement.id === 'main'"))
    pg.goto(BASE + '/products/'); pg.click('.nav-zh a'); pg.wait_for_load_state()
    ok('language switch: /products/ → /zh/products/', pg.url.endswith('/zh/products/'), pg.url)
    pg.click('.nav-zh a'); pg.wait_for_load_state()
    ok('language switch: /zh/products/ → /products/', pg.url.endswith('/products/') and '/zh/' not in pg.url, pg.url)
    ctx.close()

    # 5. Quote form (English): validation, estimate, WhatsApp message
    ctx = br.new_context(viewport={'width': 390, 'height': 844}, is_mobile=True); pg = ctx.new_page()
    pg.goto(BASE + '/quote/?lock=P8')
    ok('quote: ?lock=P8 preselects the lock', pg.input_value('#q-lock') == 'P8')
    pg.click('button[type=submit]')
    errs = [e for e in ['q-name-err', 'q-phone-err', 'q-service-err', 'q-postal-err'] if (pg.text_content('#' + e) or '').strip()]
    ok('quote: empty submit shows field errors', len(errs) == 4, str(errs))
    ok('quote: focus moves to the first invalid field', pg.evaluate("document.activeElement.id") == 'q-name')
    ok('quote: invalid fields get aria-invalid', pg.get_attribute('#q-name', 'aria-invalid') == 'true')
    ok('quote: no message prepared on invalid submit', pg.is_hidden('[data-result]'))
    pg.fill('#q-name', 'Tan Ah Kow'); pg.fill('#q-phone', '1234'); pg.select_option('#q-service', 'lost-key'); pg.fill('#q-postal', '520123')
    pg.click('button[type=submit]'); ok('quote: bad phone rejected', bool((pg.text_content('#q-phone-err') or '').strip()))
    pg.fill('#q-phone', '9123 4567'); pg.fill('#q-qty', '5'); pg.check('input[name="q-open"][value="locked"]'); pg.select_option('#q-timing', 'urgent')
    est = pg.text_content('[data-estimate]') or ''
    ok(f"quote: estimate = 5×{money(P8)} − 5% + 5×{money(EX['lostKeyPerUnit'])} + {money(EX['urgentPerVisit'])} = {money(EXPECT)}", money(EXPECT) in est, est[:110])
    with ctx.expect_page() as popup:
        pg.click('button[type=submit]')
    url = popup.value.url
    ok('quote: opens WhatsApp with the business number', '6583417888' in url or 'whatsapp' in url, url[:60])
    pre = pg.text_content('[data-result] pre') or ''
    ok('quote: message includes name, phone, service, lock, price and postal code', all(x in pre for x in ['Tan Ah Kow', '9123 4567', 'P8', money(P8), '520123']), pre[:90])
    ok('quote: result panel says to press Send (no fake success)', 'Press Send' in (pg.text_content('[data-result]') or ''))
    ctx.close()

    # 6. Quote form (Chinese) and no-JavaScript fallback
    ctx = br.new_context(viewport={'width': 390, 'height': 844}, is_mobile=True); pg = ctx.new_page(); pg.goto(BASE + '/zh/quote/')
    pg.click('button[type=submit]')
    ok('ZH: validation messages are in Chinese', '请输入' in (pg.text_content('#q-name-err') or ''))
    pg.fill('#q-name', '陈先生'); pg.fill('#q-phone', '81234567'); pg.select_option('#q-service', 'replace'); pg.select_option('#q-lock', 'P2'); pg.fill('#q-postal', '640123')
    with ctx.expect_page():
        pg.click('button[type=submit]')
    pre = pg.text_content('[data-result] pre') or ''
    ok(f"ZH: Chinese WhatsApp message with the P2 price {money(CFG['prices']['P2'])}", '您好' in pre and money(CFG['prices']['P2']) in pre, pre[:80])
    ctx.close()
    ctx = br.new_context(java_script_enabled=False); pg = ctx.new_page(); pg.goto(BASE + '/quote/')
    form = pg.evaluate("(() => { const f = document.querySelector('[data-quote]'); return { action: f.action, method: f.method, text: !!f.querySelector('textarea[name=text]') }; })()")
    ok('no-JS: form posts to wa.me with the message as "text"', form['action'].startswith('https://wa.me/6583417888') and form['method'] == 'get' and form['text'], str(form))
    ctx.close()

    # 7. Server behaviour: 301s, trailing slash, direct access, headers, 404
    class NoRedirect(urllib.request.HTTPRedirectHandler):
        def redirect_request(self, *a, **k): return None
    opener = urllib.request.build_opener(NoRedirect)

    def raw(path):
        try:
            r = opener.open(BASE + path); return r.status, r.headers
        except urllib.error.HTTPError as e:
            return e.code, e.headers
    for old, new in [('/order/', '/quote/'), ('/order', '/quote/'), ('/guides/digital-vs-combination-letterbox-lock/', '/digital-letterbox-lock/'), ('/interior-designers-developers/', '/group-letterbox-lock-replacement/')]:
        st, h = raw(old); ok(f'301 redirect {old} → {new}', st == 301 and h.get('Location') == new, f'{st} {h.get("Location")}')
    st, h = raw('/products'); ok('no trailing slash → /products/', st in (301, 307, 308) and h.get('Location') == '/products/', f'{st}')
    bad = [x for x in PATHS if raw(x)[0] != 200]; ok(f'direct access: all {len(PATHS)} sitemap URLs return 200', not bad, ', '.join(bad))
    st, h = raw('/'); ok('security headers sent (CSP, nosniff, frame-ancestors)', "frame-ancestors 'none'" in (h.get('Content-Security-Policy') or '') and h.get('X-Content-Type-Options') == 'nosniff')
    st, h = raw('/assets/css/site.css'); ok('CSS cached long-term (immutable)', 'immutable' in (h.get('Cache-Control') or ''))
    ctx = br.new_context(); pg = ctx.new_page(); r = pg.goto(BASE + '/no-such-page/')
    ok('unknown URL returns the 404 page with status 404', r.status == 404 and 'Page not found' in pg.content())
    ctx.close()

    # 8. Performance (lab): mobile emulation, 4× CPU slowdown, throttled network
    ctx = br.new_context(viewport={'width': 390, 'height': 844}, is_mobile=True, device_scale_factor=2)
    for path in ['/', '/products/', '/quote/', '/zh/', '/about/']:
        pg = ctx.new_page(); cdp = ctx.new_cdp_session(pg)
        cdp.send('Network.enable'); cdp.send('Network.emulateNetworkConditions', {'offline': False, 'latency': 150, 'downloadThroughput': 1.6 * 1024 * 1024 / 8, 'uploadThroughput': 750 * 1024 / 8})
        cdp.send('Emulation.setCPUThrottlingRate', {'rate': 4})
        pg.add_init_script("""window.__lcp=0;window.__cls=0;
          new PerformanceObserver(l=>{for(const e of l.getEntries()) window.__lcp=e.startTime}).observe({type:'largest-contentful-paint',buffered:true});
          new PerformanceObserver(l=>{for(const e of l.getEntries()) if(!e.hadRecentInput) window.__cls+=e.value}).observe({type:'layout-shift',buffered:true});""")
        pg.goto(BASE + path, wait_until='load'); pg.wait_for_timeout(600)
        m = pg.evaluate("({lcp: window.__lcp, cls: window.__cls, fcp: (performance.getEntriesByName('first-contentful-paint')[0]||{}).startTime||0})")
        ok(f"perf {path}: LCP {m['lcp']:.0f} ms, FCP {m['fcp']:.0f} ms, CLS {m['cls']:.3f}", m['lcp'] < 2500 and m['cls'] < 0.1)
        pg.close()
    ctx.close()

    # 9. Screenshots for docs/
    shots = os.path.join(ROOT, 'docs', 'screenshots'); os.makedirs(shots, exist_ok=True)
    for w, h, path, name, sel in [(390, 844, '/', 'mobile-home.png', None), (390, 844, '/zh/', 'mobile-chinese.png', None),
                                   (1366, 900, '/', 'desktop-home.png', None), (1366, 900, '/products/', 'desktop-products-prices.png', '.products-grid'),
                                   (1366, 900, '/letterbox-lock-price/', 'desktop-price-list.png', 'table'), (390, 844, '/zh/products/', 'mobile-chinese-products.png', '.products-grid'),
                                   (1366, 900, '/about/', 'desktop-about-business-details.png', '.biz'), (390, 844, '/quote/', 'mobile-quote-form.png', None)]:
        ctx = br.new_context(viewport={'width': w, 'height': h}, is_mobile=w < 700); pg = ctx.new_page(); pg.goto(BASE + path)
        if sel: pg.evaluate(f"document.querySelector('{sel}').scrollIntoView({{block: 'start'}}); window.scrollBy(0, -80)")
        pg.wait_for_timeout(300); pg.screenshot(path=os.path.join(shots, name)); ctx.close()
    br.close()

for st, name, detail in results:
    print(f'{st}  {name}' + (f'  ({detail})' if detail else ''))
passed = sum(1 for r in results if r[0] == 'PASS')
print(f'\n{passed}/{len(results)} passed')
sys.exit(0 if passed == len(results) else 1)
