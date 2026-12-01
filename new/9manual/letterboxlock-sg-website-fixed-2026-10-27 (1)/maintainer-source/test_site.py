#!/usr/bin/env python3
"""Browser regression tests for the fixed build (served at BASE)."""
import json, sys
from playwright.sync_api import sync_playwright

BASE = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:8812'
RESULTS = []
def check(name, ok, detail=''):
    RESULTS.append((name, bool(ok), detail)); print(('PASS ' if ok else 'FAIL ') + name + (f'  [{detail}]' if detail else ''), flush=True)

MOBILE = dict(viewport={'width': 390, 'height': 844}, device_scale_factor=2, is_mobile=True, has_touch=True,
              user_agent='Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1')
DESKTOP = dict(viewport={'width': 1280, 'height': 860})
WA_STUB = lambda route: route.fulfill(status=200, content_type='text/html', body='<title>wa stub</title>')

with sync_playwright() as pw:
    br = pw.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])

    # 1. no console errors, no broken photos
    ctx = br.new_context(**MOBILE)
    for path in ['/', '/products/', '/order/', '/hdb-letterbox-lock/', '/lost-letterbox-key/', '/zh/', '/zh/order/', '/zh/products/', '/about/', '/zh/hdb-letterbox-lock/', '/zh/about/']:
        pg = ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
        resp = pg.goto(BASE + path, wait_until='load')
        if resp.status == 404 and path.startswith('/zh/') and path.count('/') > 2:
            check(f'page exists {path}', False, 'not built yet'); pg.close(); continue
        pg.evaluate("document.querySelectorAll('img[loading=lazy]').forEach(i => i.loading = 'eager')")
        try: pg.wait_for_load_state('networkidle', timeout=15000)
        except Exception: pass
        broken = pg.evaluate("[...document.images].filter(i => i.getAttribute('src') && (!i.complete || i.naturalWidth === 0)).map(i => i.currentSrc || i.getAttribute('src'))")
        lazy_broken = []
        check(f'no JS errors {path}', not errs, '; '.join(errs)[:200])
        check(f'all photos load {path}', not broken and not lazy_broken, ', '.join((broken or []) + (lazy_broken or []))[:200])
        pg.close()
    ctx.close()

    # 2. JavaScript disabled: content visible, order fallback shown
    ctx = br.new_context(java_script_enabled=False, **MOBILE); pg = ctx.new_page()
    pg.goto(BASE + '/', wait_until='load')
    hidden = pg.evaluate("[...document.querySelectorAll('.rv')].filter(e => getComputedStyle(e).opacity === '0').length")
    check('no-JS: homepage sections visible', hidden == 0, f'{hidden} hidden')
    pg.goto(BASE + '/products/', wait_until='load')
    vis = pg.evaluate("[...document.querySelectorAll('.pcard')].filter(e => e.offsetParent !== null).length")
    check('no-JS: all product cards visible', vis >= 9, f'{vis} visible')
    pg.goto(BASE + '/order/', wait_until='load')
    check('no-JS: order WhatsApp fallback shown', pg.is_visible('.jsfail') and not pg.is_visible('#orderForm'))
    ctx.close()

    # 3. site.js fails to load: page recovers
    ctx = br.new_context(**MOBILE); pg = ctx.new_page()
    pg.route('**/assets/js/site*.js*', lambda r: r.abort())
    pg.goto(BASE + '/', wait_until='load'); pg.wait_for_timeout(300)
    cls = pg.evaluate('document.documentElement.className')
    hidden = pg.evaluate("[...document.querySelectorAll('.rv')].filter(e => getComputedStyle(e).opacity === '0').length")
    check('script blocked: page marked js-failed and content visible', 'js-failed' in cls and hidden == 0, f'class="{cls}", hidden={hidden}')
    pg.goto(BASE + '/order/', wait_until='load'); pg.wait_for_timeout(300)
    check('script blocked: order fallback shown', pg.is_visible('.jsfail'))
    ctx.close()

    # 4. Mobile order submit -> exactly one WhatsApp hand-off, same tab, one lead event
    for label, opts in (('mobile', MOBILE), ('desktop', DESKTOP)):
        ctx = br.new_context(**opts); ctx.route('https://wa.me/**', WA_STUB)
        pg = ctx.new_page(); popups = []; navs = []
        ctx.on('page', lambda p: popups.append(p))
        pg.on('framenavigated', lambda f: navs.append(f.url) if f == pg.main_frame and 'wa.me' in f.url else None)
        pg.goto(BASE + '/order/?model=P2', wait_until='load')
        pg.fill('#postal', '520123')
        pg.click('#orderForm [type=submit]'); pg.wait_for_timeout(1500)
        wa_tabs = [p for p in popups if p != pg]
        total = len(wa_tabs) + len(navs)
        if label == 'mobile':
            check('mobile submit: exactly one WhatsApp hand-off in the same tab', total == 1 and len(navs) == 1, f'popups={len(wa_tabs)} same-tab={len(navs)}')
        else:
            check('desktop submit: exactly one WhatsApp tab, order page kept', total == 1 and len(wa_tabs) == 1 and 'order' in pg.url, f'popups={len(wa_tabs)} same-tab={len(navs)}')
            if wa_tabs: check('desktop submit: message contains order lines and sector', 'P2' in wa_tabs[0].url and '52' in wa_tabs[0].url)
        ctx.close()

    # 5. Validation: postal + lost-key authorisation
    ctx = br.new_context(**MOBILE); ctx.route('https://wa.me/**', WA_STUB); pg = ctx.new_page()
    pg.goto(BASE + '/order/', wait_until='load')
    pg.click('#orderForm [type=submit]'); pg.wait_for_timeout(200)
    check('validation: empty postal code blocked with message', pg.inner_text('#err-postal').strip() != '' and 'wa.me' not in pg.url)
    pg.fill('#postal', '83'); pg.check('input[name=access][value=LOST_KEY_LOCKED]', force=True)
    pg.click('#orderForm [type=submit]'); pg.wait_for_timeout(200)
    check('validation: lost key requires authorisation tick', pg.inner_text('#err-auth').strip() != '' and 'wa.me' not in pg.url)
    summ = pg.inner_text('[data-summary]')
    check('lost key fee shown per mailbox (S$25)', 'S$25' in summ and 'S$75' in summ, summ.replace('\n', ' | ')[:160])
    ctx.close()

    # 6. Cart: per-line quantity, remove, empty state, desktop header count, single add_to_cart event
    ctx = br.new_context(**DESKTOP); pg = ctx.new_page()
    pg.goto(BASE + '/products/', wait_until='load')
    check('desktop: header order link visible', pg.is_visible('.hdr-order'))
    pg.click('[data-add="P2"]'); pg.wait_for_timeout(200)
    cnt = pg.inner_text('.hdr-order [data-cart-count]')
    ev = pg.evaluate("(window.dataLayer||[]).filter(e => e.event === 'add_to_cart').length")
    check('desktop: header count updates after add', cnt.strip() == '1', cnt)
    check('analytics: one add_to_cart event per click (no duplicate)', ev == 1, f'{ev} events')
    pg.goto(BASE + '/order/', wait_until='load')
    check('order: list shows the added lock, empty note hidden', pg.locator('[data-cart] li').count() == 1 and not pg.is_visible('[data-cart-empty]'))
    pg.click('[data-cart] [data-line-qty="1"]'); pg.click('[data-cart] [data-line-qty="1"]'); pg.wait_for_timeout(150)
    q = pg.inner_text('[data-cart] output'); tot = pg.inner_text('[data-total]')
    check('order: per-line quantity edit updates total', q.strip() == '3' and tot.strip() == 'S$150', f'qty={q} total={tot}')
    lbl = pg.get_attribute('[data-cart] .rm', 'aria-label')
    check('order: remove button names the product', lbl and 'P2' in lbl, lbl)
    pg.click('[data-cart] .rm'); pg.wait_for_timeout(150)
    check('order: empty-list note shown after removing', pg.is_visible('[data-cart-empty]'))
    sw = pg.evaluate("[...document.querySelectorAll('[data-colours] .sw')].every(s => s.getAttribute('role')==='img' && s.getAttribute('aria-label'))")
    check('order: colour swatches have accessible names', sw)
    pg.goto(BASE + '/', wait_until='load')
    pg.evaluate("document.addEventListener('click', e => { if (e.target.closest('a[href^=\"https://wa.me/\"]')) e.preventDefault(); })")
    pg.locator('main a[href^="https://wa.me/"]:visible').first.click()
    wa_ev = pg.evaluate("(window.dataLayer||[]).filter(e => e.event === 'whatsapp_click').length")
    check('analytics: WhatsApp click reported as whatsapp_click', wa_ev == 1, f'{wa_ev}')
    ctx.close()

    # 7. Mobile drawer: focus stays inside, background inert, Escape returns focus
    ctx = br.new_context(**MOBILE); pg = ctx.new_page()
    pg.goto(BASE + '/', wait_until='load')
    pg.click('[data-menu]'); pg.wait_for_timeout(400)
    inert = pg.evaluate("document.querySelector('main').hasAttribute('inert')")
    inside = True
    for _ in range(40):
        pg.keyboard.press('Tab')
        if not pg.evaluate("document.querySelector('#drawer').contains(document.activeElement)"): inside = False; break
    for _ in range(5):
        pg.keyboard.press('Shift+Tab')
        if not pg.evaluate("document.querySelector('#drawer').contains(document.activeElement)"): inside = False; break
    pg.keyboard.press('Escape'); pg.wait_for_timeout(300)
    back = pg.evaluate("document.activeElement && document.activeElement.hasAttribute('data-menu')")
    released = not pg.evaluate("document.querySelector('main').hasAttribute('inert')")
    check('drawer: background inert while open', inert)
    check('drawer: Tab and Shift+Tab stay inside', inside)
    check('drawer: Escape closes, focus returns to Menu, page released', back and released)
    ctx.close()

    # 8. Chinese order page strings
    ctx = br.new_context(**MOBILE); pg = ctx.new_page()
    pg.goto(BASE + '/zh/order/', wait_until='load')
    pg.evaluate("localStorage.setItem('ll_cart_v3', JSON.stringify([{id:'P4',colour:'Black',qty:1}]))"); pg.reload(wait_until='load')
    rm = pg.get_attribute('[data-cart] .rm', 'aria-label') or ''
    check('zh order: remove label in Chinese', rm.startswith('移除'), rm)
    ctx.close()
    br.close()

fails = [r for r in RESULTS if not r[1]]
print(f'\n{len(RESULTS) - len(fails)}/{len(RESULTS)} checks passed')
json.dump([{'check': n, 'pass': ok, 'detail': d} for n, ok, d in RESULTS], open('/home/ubuntu/letterbox_audit/build/test_results.json', 'w'), indent=1, ensure_ascii=False)
