#!/usr/bin/env python3
"""Reproducible fix build for letterboxlock.sg.

Input : dist/dist (the original bundle, never modified)
Output: build/site (deployable static site)

Every text replacement is counted against an expected total, so a silent miss or an
over-broad replacement fails the build instead of shipping.
"""
import hashlib, html, json, re, shutil, sys, urllib.parse
from pathlib import Path
from PIL import Image, ImageOps

BASE = Path('/home/ubuntu/letterbox_audit')
SRC, OUT, B = BASE / 'dist/dist', BASE / 'build/site', BASE / 'build'
GAL, FRAG = BASE / 'evidence/live_gallery', B / 'zh_frag'
ORIGIN, TODAY = 'https://www.letterboxlock.sg', '2026-10-27'
WA_PHONE = '6583417888'
ZH_NEW = ['24-hour-letterbox-locksmith', 'mailbox-lock-replacement', 'letterbox-lock-installation', 'interior-designers-developers',
          'hdb-letterbox-lock', 'condo-mailbox-lock', 'group-letterbox-lock-replacement', 'compatibility-guide', 'repair-or-replace',
          'about', 'privacy-policy', 'terms', 'warranty', 'cancellation']
STAGE = sys.argv[1] if len(sys.argv) > 1 else 'full'   # 'en' = before zh fragments exist, 'full' = assemble zh pages too

TALLY, PROBLEMS = {}, []
def rep(t, old, new, label):
    n = t.count(old)
    TALLY[label] = TALLY.get(label, 0) + n
    return t.replace(old, new) if n else t
def resub(t, pat, new, label, flags=0):
    t2, n = re.subn(pat, new, t, flags=flags)
    TALLY[label] = TALLY.get(label, 0) + n
    return t2
def wa_quote(s): return urllib.parse.quote(s, safe="!'()*-._~")
def wa_href(text): return f'https://wa.me/{WA_PHONE}?text={wa_quote(text)}'

# ---------------------------------------------------------------- A. fresh copy
if OUT.exists(): shutil.rmtree(OUT)
shutil.copytree(SRC, OUT)
(OUT / '.nojekyll').write_text('')

# ---------------------------------------------------------------- B. real photos (restored from the live site, metadata stripped)
corpus = ' '.join(p.read_text(errors='ignore') for p in OUT.rglob('*') if p.suffix in ('.html', '.js'))
needed = sorted(set(re.findall(r'(?:assets/img/gallery/|"img":")([\w\-]+\.jpg)', corpus)))
gdir = OUT / 'assets/img/gallery'; gdir.mkdir(parents=True, exist_ok=True)
img_report = []
for n in needed:
    src = GAL / n
    if not src.exists(): PROBLEMS.append(f'photo missing from live copy: {n}'); continue
    im = Image.open(src); had_exif = bool(im.info.get('exif')) or bool(getattr(im, 'getexif', lambda: {})())
    im = ImageOps.exif_transpose(im).convert('RGB')
    if im.width > 1200: im = im.resize((1200, round(im.height * 1200 / im.width)), Image.LANCZOS)
    im.save(gdir / n, 'JPEG', quality=82, optimize=True, progressive=True)
    img_report.append((n, im.size, src.stat().st_size, (gdir / n).stat().st_size, had_exif))
    if n.startswith('job-'):   # gallery thumbnails are shown at about 400 CSS px; the full photo stays for the enlarged view
        th = im.copy(); th.thumbnail((640, 640 * 4), Image.LANCZOS)
        th.save(gdir / n.replace('.jpg', '-640.jpg'), 'JPEG', quality=80, optimize=True, progressive=True)

# ---------------------------------------------------------------- C. CSS
css_p = OUT / 'assets/css/site.css'; css = css_p.read_text()
css = rep(css, '--wa:#1fa855; --wa-d:#178a45;', '--wa:#15803d; --wa-d:#116a32;', 'css:wa-contrast')
css = rep(css, '.rv{opacity:0;transform:translateY(16px);transition:opacity .7s var(--ease),transform .7s var(--ease)}',
          '.rv{transition:opacity .7s var(--ease),transform .7s var(--ease)}\n.js:not(.js-failed) .rv{opacity:0;transform:translateY(16px)}', 'css:rv-guard')
css = rep(css, '.rv.in{opacity:1;transform:none}', '.js:not(.js-failed) .rv.in{opacity:1;transform:none}', 'css:rv-in')
css = rep(css, '.products.top-only .pcard[data-top="0"]{display:none}', '.js:not(.js-failed) .products.top-only .pcard[data-top="0"]{display:none}', 'css:top-only')
css = rep(css, '.faq.collapsed details.more{display:none}', '.js:not(.js-failed) .faq.collapsed details.more{display:none}', 'css:faq-collapsed')
css = rep(css, '.cart li{display:grid;grid-template-columns:1fr auto auto;', '.cart li{display:grid;grid-template-columns:1fr auto auto auto;', 'css:cart-grid')
css = rep(css, '"PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif;', '"PingFang SC","Hiragino Sans GB","Microsoft YaHei","Noto Sans SC","Noto Sans CJK SC",sans-serif;', 'css:cjk-font')
css += '''
/* ---- fixes 2026-10-27 ---- */
/* Without JavaScript (or if site.js fails to load) hide controls that need it and show the WhatsApp fallback instead. */
.no-js [data-add],.no-js [data-show-all],.no-js [data-faq-more],.no-js .filters,.no-js [data-filter-status],.no-js [data-share],.no-js [data-colour-for],.no-js [data-menu],.no-js #orderForm,.no-js #quiz,.no-js .mrt,
.js-failed [data-add],.js-failed [data-show-all],.js-failed [data-faq-more],.js-failed .filters,.js-failed [data-filter-status],.js-failed [data-share],.js-failed [data-colour-for],.js-failed [data-menu],.js-failed #orderForm,.js-failed #quiz,.js-failed .mrt{display:none!important}
.jsfail{display:none}.no-js .jsfail,.js-failed .jsfail{display:block}
.jsfail{margin:0 0 22px;padding:20px;border:1px solid var(--line);border-radius:var(--r-lg);background:#fff}
.jsfail h2{font-size:20px;margin:0 0 8px}.jsfail p{margin:0 0 16px}
/* Desktop order link with live count (the mobile bar that holds the count is hidden from 900px). */
.hdr-actions .hdr-order{display:none}
@media(min-width:900px){.hdr-actions .hdr-order{display:inline-flex}}
.hdr-order .count{min-width:18px;height:18px;border-radius:9px;background:var(--blue);color:#fff;font-size:11px;line-height:18px;text-align:center;padding:0 5px}
/* "from S$50" stat */
.stats b small{font-size:.55em;font-weight:400;margin-right:.2em;letter-spacing:.02em}
/* Per-line quantity in the order list */
.cart .q{display:inline-flex;align-items:center;gap:6px}
.cart .q button{width:30px;height:30px;border-radius:50%;border:1px solid var(--line);background:#fff;color:var(--ink);font-size:16px;line-height:1;cursor:pointer}
.cart .q button:disabled{opacity:.4;cursor:default}
.cart .q output{min-width:22px;text-align:center;font-weight:500;color:var(--ink)}
'''
css_p.write_text(css)

# ---------------------------------------------------------------- D. JS (one source body, two data headers)
body = (B / 'src/site.body.js').read_text()
body = body.replace("(function () {\n  'use strict';", "(function () {\n  'use strict';\n  window.__LL_READY = true;", 1)
for lang in ('en', 'zh'):
    d = json.loads((B / f'src/data.{lang}.json').read_text())
    d['ga4'] = ''   # set your GA4 measurement ID here, e.g. "G-ABC123XYZ9"
    for p in d['products']:
        if p['id'] == 'P9':
            p['enShort'] = 'Zinc-alloy body with 4 dials and 10,000 combinations.'
            p['zhShort'] = '锌合金锁身，4 个转轮，10,000 种组合。'
    js = 'window.__LL__=' + json.dumps(d, ensure_ascii=False, separators=(',', ':')) + ';\n' + body
    (OUT / f"assets/js/{'site.js' if lang == 'en' else 'site.zh.js'}").write_text(js)

# ---------------------------------------------------------------- E. per-page transforms
def rel(p):
    if p.name != 'index.html': return p.relative_to(OUT).with_suffix('').as_posix()   # e.g. 404.html -> '404'
    r = p.relative_to(OUT).parent.as_posix(); return '' if r == '.' else r
def url_of(r): return f'{ORIGIN}/{r}/' if r else f'{ORIGIN}/'

INLINE = ("<script>(function(d){d.className=d.className.replace(/\\bno-js\\b/,'js');"
          "addEventListener('load',function(){if(!window.__LL_READY)d.className+=' js-failed'})})(document.documentElement)</script>")
WA_QUOTE_EN = wa_href("Hi, I'd like a written quote for a letterbox lock. I'll send a photo of the mailbox front.")
WA_QUOTE_ZH = wa_href('您好，我想要信箱锁的书面报价。我会发送信箱正面的照片。')
JSFAIL = {
    'en': f'<div class="jsfail" role="note"><h2>Order on WhatsApp instead</h2><p>The online order form needs JavaScript, which is off or blocked in this browser. Send a photo of your mailbox front and your postal code on WhatsApp and we will reply with the right lock and a written price. You still pay only after it works.</p><div class="cta-row"><a class="btn btn-wa btn-wide" href="{WA_QUOTE_EN}" target="_blank" rel="noopener" data-wa="quote">WhatsApp a photo</a><a class="btn btn-light btn-wide" href="tel:+6583417888">Call 8341 7888</a></div></div>',
    'zh': f'<div class="jsfail" role="note"><h2>请改用 WhatsApp 下单</h2><p>在线订单表格需要启用 JavaScript，但此浏览器已关闭或拦截。请通过 WhatsApp 发送信箱正面照片和邮编，我们会回复合适的锁款和书面报价。同样是装好确认后才付款。</p><div class="cta-row"><a class="btn btn-wa btn-wide" href="{WA_QUOTE_ZH}" target="_blank" rel="noopener" data-wa="quote">WhatsApp 发照片</a><a class="btn btn-light btn-wide" href="tel:+6583417888">致电 8341 7888</a></div></div>',
}
I_LOCK = '<symbol id="i-lock" viewBox="0 0 24 24"><path d="M18 8h-1V6a5 5 0 0 0-10 0v2H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2zm-6 9a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm3.1-9H8.9V6a3.1 3.1 0 0 1 6.2 0z"/></symbol>'

TITLES = {  # path -> (title, description or None)   all <= 60 / 160 chars
    '': ('Letterbox Lock Singapore | 24-Hour Replacement from S$50', None),
    '24-hour-letterbox-locksmith': ('24-Hour Letterbox Locksmith Singapore | No Night Rate', '24-hour letterbox lock service across Singapore: lost keys, jammed locks and urgent replacements. Flat +S$10 urgent fee, no night rate, pay after it works.'),
    'areas': ('Letterbox Lock Service Areas Singapore | Islandwide 24h', 'Letterbox lock replacement across Singapore: every HDB town, condo and landed estate, near any MRT or LRT line. Check your station for the next visit window.'),
    'bto-letterbox-lock': (None, 'Just got your BTO keys? Upgrade to a keyless or digital letterbox lock from S$50 installed. Neighbour group buys: 5% off locks from 5 units, 10% from 10.'),
    'condo-mailbox-lock': (None, 'Condo mailbox lock replacement for residents and MCSTs. Matched to your mail room, installed from S$50, with bulk pricing and paperwork for whole estates.'),
    'digital-letterbox-lock': ('Digital Letterbox Lock Singapore | From S$60 Installed', None),
    'group-letterbox-lock-replacement': ('Bulk Letterbox Lock Replacement | BTO, MCST & Town Councils', 'Bulk letterbox lock replacement for BTO neighbours, MCSTs and town councils. 5% off locks from 5 units, 10% from 10. One visit, one invoice.'),
    'hdb-letterbox-lock': (None, 'HDB letterbox lock replacement and keyless upgrades in every town. Fit confirmed from your photo, installed from S$50, 24 hours, 1-year warranty.'),
    'interior-designers-developers': ('Letterbox Locks for Designers, Contractors & Developers', 'Letterbox lock supply and installation for ID firms, contractors and developers. Fitted to your handover date, matching locks across a project, one invoice.'),
    'letterbox-lock-installation': (None, 'Letterbox lock installation in Singapore: old lock removed, new lock fitted, aligned and tested, code set with you. From S$50 with the lock, 1-year warranty.'),
    'letterbox-lock-price': ('Letterbox Lock Replacement Cost Singapore | S$50–S$85', None),
    'letterbox-lock-replacement': ('Letterbox Lock Replacement Singapore | From S$50 Installed', 'Letterbox and mailbox lock replacement for HDB, BTO, condo and landed homes. Fit confirmed from your photo, from S$50 installed, 1-year warranty, pay after.'),
    'lost-letterbox-key': ('Lost Letterbox Key Singapore | Opened & Replaced from S$75', None),
    'moving-in-change-letterbox-lock': ('Moving In? Change Your Letterbox Lock | Resale & Rental', None),
    'no-battery-letterbox-lock': ('No-Battery Combination Letterbox Lock | From S$50 Installed', None),
    'superglued-letterbox-lock': ('Superglued or Vandalised Letterbox Lock | Singapore 24h', None),
    'products/p5-ergonomic-combination-lock': ('P5 Ergonomic Combination Lock | Letterbox Lock S$60', None),
    'products/p6-zinc-alloy-combination-lock': ('P6 Zinc Alloy Combination Lock | Letterbox Lock S$65', None),
    'zh': ('新加坡信箱锁｜换锁开锁 24 小时，含安装 S$50 起', '新加坡组屋、预购组屋（BTO）和公寓信箱锁更换：发照片确认锁款，含安装 S$50 起。钥匙丢了可 24 小时开锁换锁；装好确认后才付款，保修 1 年。'),
    'zh/lost-letterbox-key': ('信箱钥匙丢了怎么办？新加坡开锁换锁 S$75 起', '信箱钥匙丢了、信箱打不开？24 小时上门开锁并换新锁，S$75 起（开锁每个信箱 S$25，锁价含安装）。证件只查看不复印，确认锁可正常运作后才付款。'),
    'zh/letterbox-lock-replacement': ('新加坡换信箱锁｜组屋公寓上门更换 S$50 起', '要换信箱锁？适合组屋、预购组屋（BTO）、共管公寓及有地住宅。发信箱正面照片确认尺寸，15–30 分钟安装；S$50 起含安装，保修 1 年，装好才付款。'),
    'zh/letterbox-lock-price': ('新加坡信箱锁价格｜换锁安装 S$50 起', '新加坡换信箱锁多少钱？9 款锁含安装 S$50–S$85；信箱钥匙丢失开锁每个单位 +S$25，紧急上门 +S$10。不收上门费，施工前书面报价。'),
    'zh/products': ('新加坡信箱锁款式与价格｜密码锁、电子锁', '比较 9 款信箱锁：免电池密码信箱锁、电子密码锁和钥匙锁。组屋及公寓上门安装 S$50–S$85，价格已含安装，锁和安装保修 1 年。'),
}
H1S = {  # path -> (old kicker, old h1, new kicker, new h1)
    '': ('Singapore · Open 24 hours', 'Letterbox Locks, Installed', 'Installed islandwide · Open 24 hours', 'Letterbox Lock Replacement Singapore'),
    '24-hour-letterbox-locksmith': ('Islandwide letterbox locksmith', '24 Hours. Every Day.', '24 hours. Every day.', '24-Hour Letterbox Locksmith, Islandwide'),
    'group-letterbox-lock-replacement': ('BTO · MCST · Town councils', 'One Partner. The Whole Block.', 'BTO · MCST · Town councils', 'Bulk Letterbox Lock Replacement'),
    'no-battery-letterbox-lock': ('Keyless combination letterbox lock', 'No Key. No Battery.', 'No key. No battery.', 'No-Battery Combination Letterbox Lock'),
    'bto-letterbox-lock': ('BTO letterbox lock', 'New BTO? Go Keyless.', 'New BTO? Go keyless.', 'BTO Letterbox Lock Replacement'),
    'mailbox-lock-replacement': ('Landed · gate-post · outdoor', 'Built for the Weather', 'Landed · gate-post · outdoor', 'Landed &amp; Outdoor Mailbox Lock Replacement'),
    'hdb-letterbox-lock': ('Every HDB town', 'HDB Letterbox Locks', 'Every HDB town', 'HDB Letterbox Lock Replacement'),
    'condo-mailbox-lock': ('Residents · MCST · Managing agents', 'Condo Mailbox Locks', 'Residents · MCST · Managing agents', 'Condo Mailbox Lock Replacement'),
    'zh': ('新加坡 · 24 小时营业', '信箱锁，装好再付款', '新加坡 · 24 小时营业', '新加坡换信箱锁，装好再付款'),
}
COPY = [  # (old, new, expected total across the site, label)  -- applied to every page
    ('<li><b>S$50</b><span>from, installed</span></li>', '<li><b><small>from</small>S$50</b><span>installed</span></li>', 4, 'stat-from-installed'),
    ('<li><b>S$60</b><span>from, installed</span></li>', '<li><b><small>from</small>S$60</b><span>installed</span></li>', 1, 'stat-from-installed-60'),
    ('<li><b>S$75</b><span>from, all-in</span></li>', '<li><b><small>from</small>S$75</b><span>opening + new lock</span></li>', 1, 'stat-all-in'),
    ('from S$75 all-in', 'from S$75 including the new lock', 4, 'all-in'),
    ('From S$75 all-in.', 'From S$75 including the new lock.', 1, 'all-in-cap'),
    ('Opening starts from S$25 per unit', 'Opening is S$25 per mailbox', 10, 'lost-key-fee'),
    ('5% off from 5 units', '5% off locks from 5 units', 9, 'bulk-on-locks'),
    ('Trusted by Singapore residents since 2015', 'Rated by Singapore residents, on Carousell since 2015', 1, 'since-2015'),
    ('Verified Carousell review', 'Carousell review', 12, 'verified'),
    ('Singapore’s dedicated letterbox lock specialist.', 'A letterbox lock specialist serving all of Singapore.', 42, 'footer-dedicated'),
    ('"description":"Dedicated letterbox and mailbox lock specialist in Singapore, open 24 hours.', '"description":"Letterbox and mailbox lock specialist serving Singapore, open 24 hours.', 60, 'schema-dedicated'),
    ('Our toughest build: zinc alloy plus 10,000 combinations.', 'Zinc-alloy body with 4 dials and 10,000 combinations.', 19, 'toughest'),
    ('最坚固的款式：锌合金锁身 + 10,000 种组合。', '锌合金锁身，4 个转轮，10,000 种组合。', 9, 'toughest-zh'),
    ('<li>Toughest body in the range</li>', '<li>Solid zinc-alloy body</li>', 1, 'toughest-pro'),
    ('<li>全系列最坚固</li>', '<li>实心锌合金锁身</li>', 1, 'toughest-pro-zh'),
    ('<span class="pr">from +S$25</span>', '<span class="pr">from +S$25 per mailbox</span>', 1, 'jammed-per-mailbox'),
    ('<span class="pr">起 +S$25</span>', '<span class="pr">每个信箱 +S$25 起</span>', 1, 'jammed-per-mailbox-zh'),
    ('<p>Open 24 hours, every day · <a', '<p>Open 24 hours, every day (urgent visits subject to availability) · <a', 42, 'footer-24h'),
    ('<p>24 小时营业，全年无休 · <a', '<p>24 小时营业，全年无休（紧急上门视当时安排而定） · <a', 16, 'footer-24h-zh'),
    ('付款方式: PayNow · Bank transfer · Cash', '付款方式：PayNow · 银行转账 · 现金', 16, 'zh-payment'),
    ('<h2>Every MRT station, every postal code</h2>', '<h2>Every MRT line, islandwide</h2>', 1, 'mrt-h2'),
    ('<p>Every MRT station, every postal code.</p>', '<p>Every MRT line and HDB town, plus landed estates.</p>', 1, 'mrt-p'),
    ('href="/digital-letterbox-lock/">Learn more</a>', 'href="/digital-letterbox-lock/">Digital lock details</a>', 1, 'learn-more-1'),
    ('href="/no-battery-letterbox-lock/">Learn more</a>', 'href="/no-battery-letterbox-lock/">No-battery lock details</a>', 1, 'learn-more-2'),
    ('href="/zh/digital-letterbox-lock/">了解更多</a>', 'href="/zh/digital-letterbox-lock/">电子锁详情</a>', 1, 'learn-more-zh-1'),
    ('href="/zh/no-battery-letterbox-lock/">了解更多</a>', 'href="/zh/no-battery-letterbox-lock/">免电池锁详情</a>', 1, 'learn-more-zh-2'),
    ('开锁并换新锁，全包 S$75 起', '开锁并换新锁，S$75 起（含新锁及安装）', 5, 'all-in-zh'),
    ('<span>起，全包</span>', '<span>起，含开锁及新锁</span>', 1, 'stat-all-in-zh'),
    ('<h2>自 2015 年起深受新加坡居民信赖</h2>', '<h2>新加坡居民好评，2015 年起在 Carousell 服务</h2>', 1, 'since-2015-zh'),
    ('<h1>Service areas</h1>', '<h1>Letterbox Lock Service Areas in Singapore</h1>', 1, 'areas-h1'),
]
EXPECT = {lbl: n for _, _, n, lbl in COPY}
ZH_COPY = [  # Chinese wording fixes from the zh review (counts include the two script data files)
    ('一张照片配对，15–30 分钟装好，看完视频才付款。', '发一张信箱正面照片，我们先确认合适锁款；15–30 分钟装好，确认视频中锁可正常运作后才付款。', 1, 'zh-hero-replacement'),
    ('看完视频才付款', '看过视频确认可用才付款', 17, 'zh-pay-after-video'),
    ('组屋信箱标准的同款替换', '适合组屋信箱的同规格替换锁', 10, 'zh-hdb-like-for-like'),
    ('大转轮易握密码锁', '大转盘易握式密码信箱锁', 26, 'zh-name-p5'),
    ('密码锁 + 备用钥匙', '密码锁（附备用钥匙）', 26, 'zh-name-p3'),
    ('信箱门 + 邮区号码。', '请发送信箱正面照片及邮编（或前两位邮区号）。', 1, 'zh-step-photo'),
    ('团购 / MCST', '团购／管理委员会（MCST）', 33, 'zh-group-label'),
    ('组屋、BTO、公寓', '组屋、预购组屋（BTO）、公寓', 19, 'zh-bto-first-mention'),
]
EXPECT.update({lbl: n for _, _, n, lbl in ZH_COPY})

def set_meta(t, old, new, label):
    """Replace a page title/description everywhere in <head> (HTML attributes, <title>, JSON-LD)."""
    head, sep, rest = t.partition('</head>')
    pairs = {}
    for f in (lambda s: html.escape(s, quote=True), lambda s: html.escape(s, quote=False), lambda s: s, lambda s: json.dumps(s, ensure_ascii=False)[1:-1]):
        pairs.setdefault(f(old), f(new))
    n = 0
    for v in sorted(pairs, key=len, reverse=True):
        if v and v in head:
            n += head.count(v); head = head.replace(v, pairs[v])
    TALLY[label] = TALLY.get(label, 0) + n
    return head + sep + rest

def transform(p, t):
    r = rel(p); zh = r == 'zh' or r.startswith('zh/'); lang = 'zh' if zh else 'en'; pfx = '/zh' if zh else ''
    # 1. no-JS / failed-JS guard
    t = resub(t, r'<html lang="([^"]+)"(?: class="([^"]*)")?>', lambda m: f'<html lang="{m.group(1)}" class="{((m.group(2) or "") + " no-js").strip()}">', 'no-js-class')
    if INLINE not in t: t = rep(t, '<meta charset="utf-8">', '<meta charset="utf-8">\n' + INLINE, 'no-js-inline')
    # 2. logo accessible name = its visible text
    t = resub(t, r'(<a class="logo" href="[^"]*") aria-label="[^"]*"', r'\1', 'logo-aria')
    # 3. lightbox close label
    t = resub(t, r'<button type="button" class="lb-close" aria-label="[^"]*">', f'<button type="button" class="lb-close" aria-label="{"关闭图片" if zh else "Close photo"}">', 'lightbox-label')
    # 4. analytics: add_to_cart is already sent (with product data) by the script
    t = resub(t, r'(data-add="P\d") data-ev="add_to_cart"', r'\1', 'dup-add-to-cart')
    # 5. colour swatches get an accessible name
    t = resub(t, r'<span class="sw sw-(\w+)" title="([^"]+)"></span>', r'<span class="sw sw-\1" role="img" aria-label="\2" title="\2"></span>', 'swatch-role')
    # 5b. gallery thumbnails load the 640 px version; the lightbox still opens the full photo
    t = resub(t, r'(data-lightbox="/assets/img/gallery/(job-[\w-]+)\.jpg"[^>]*>\s*<img src="/assets/img/gallery/)(job-[\w-]+)\.jpg"', r'\1\3-640.jpg"', 'gallery-thumbs')
    # 6. desktop order link with live count; drop the duplicate nav "Order" link
    if 'id="i-lock"' not in t: t = rep(t, '</svg>\n<a class="skip"', I_LOCK + '</svg>\n<a class="skip"', 'add-lock-symbol')
    cur = ' aria-current="page"' if r in ('order', 'zh/order') else ''
    hdr_order = f'<a class="hdr-order" href="{pfx}/order/" data-ev="order_header"{cur}><svg class="i" aria-hidden="true"><use href="#i-lock"/></svg>{"下单" if zh else "Order"}<span class="count" data-cart-count hidden>0</span></a>\n      '
    if 'class="hdr-order"' not in t: t = rep(t, '<button type="button" data-menu ', hdr_order + '<button type="button" data-menu ', 'hdr-order')
    t = resub(t, r'(<nav class="nav" aria-label="Primary">.*?)<a href="(?:/zh)?/order/"(?: aria-current="page")?>(?:Order|下单)</a>(.*?</nav>)', r'\1\2', 'nav-order-dup', re.S)
    # 7. sitewide copy fixes
    for old, new, _, lbl in COPY: t = rep(t, old, new, lbl)
    for old, new, _, lbl in ZH_COPY: t = rep(t, old, new, lbl)
    # 8. titles / descriptions
    if r in TITLES:
        nt, nd = TITLES[r]
        if nt:
            ot = html.unescape(re.search(r'<title>(.*?)</title>', t, re.S).group(1))
            t = set_meta(t, ot, nt, 'title:' + (r or 'home'))
        if nd:
            od = html.unescape(re.search(r'<meta name="description" content="([^"]*)"', t).group(1))
            t = set_meta(t, od, nd, 'desc:' + (r or 'home'))
    # 9. descriptive H1s (slogan kept as the small kicker line)
    if r in H1S:
        ok, oh, nk, nh = H1S[r]
        t = rep(t, f'<p class="kicker">{ok}</p><h1>{oh}</h1>', f'<p class="kicker">{nk}</p><h1>{nh}</h1>', 'h1:' + (r or 'home'))
    # 10. products page: an h2 before the product-card h3s
    if r in ('products', 'zh/products'):
        t = resub(t, r'(<div class="products[^"]*"[^>]*data-products[^>]*>)', f'<h2 class="sr-only">{"全部 9 款信箱锁" if zh else "All 9 letterbox lock models"}</h2>' + r'\1', 'products-h2', 0)
    # 11. order page fallback when JavaScript is unavailable
    if r in ('order', 'zh/order') and 'class="jsfail"' not in t:
        t = rep(t, '<form id="orderForm" novalidate>', JSFAIL[lang] + '\n    <form id="orderForm" novalidate>', 'order-jsfail')
    # 12. lost-key pages: the urgent WhatsApp message should say the key is lost
    if r in ('lost-letterbox-key', 'zh/lost-letterbox-key'):
        def fix(m):
            q = urllib.parse.unquote(m.group(2)); q2 = q.replace('my letterbox is locked / jammed.', "my letterbox is locked and I've lost the key.").replace('我的信箱锁住了/卡住了。', '我的信箱锁住了，钥匙丢了。')
            return m.group(1) + (wa_quote(q2) if q2 != q else m.group(2)) + '"'
        before = t; t = re.sub(r'(href="https://wa\.me/' + WA_PHONE + r'\?text=)([^"]+)"', fix, t)
        TALLY['lost-key-prefill'] = TALLY.get('lost-key-prefill', 0) + (before != t)
    return t

pages = sorted(OUT.rglob('*.html'))
for p in pages: p.write_text(transform(p, p.read_text()))
for name_ in ('site.js', 'site.zh.js'):   # same wording fixes inside the product data used by the order form
    jp = OUT / 'assets/js' / name_; js = jp.read_text()
    for old, new, _, lbl in ZH_COPY: js = rep(js, old, new, lbl)
    jp.write_text(js)

# ---------------------------------------------------------------- F. assemble the 14 Chinese pages
zh_tpl = (OUT / 'zh/letterbox-lock-price/index.html').read_text()
ZH_CARDS = {m.group(1): m.group(2) for m in re.finditer(r'<article class="pcard[^"]*" id="(P\d|[\w-]+)"[^>]*>(.*?)</article>', (OUT / 'zh/products/index.html').read_text(), re.S)}
def part(t, start_pat, end_tag):
    m = re.search(start_pat, t); e = t.index(end_tag, m.start()) + len(end_tag); return t[m.start():e]
ZH_WA = {}
for a in re.finditer(r'<a [^>]*href="(https://wa\.me/[^"]+)"[^>]*data-wa="(\w+)"', (OUT / 'zh/index.html').read_text()):
    ZH_WA.setdefault(a.group(2), a.group(1))
ZH_WA['quote'] = WA_QUOTE_ZH
built_zh = []
if STAGE == 'full':
    for slug in ZH_NEW:
        fp = FRAG / f'{slug}.json'
        if not fp.exists(): PROBLEMS.append(f'zh fragment missing: {slug}'); continue
        fr = json.loads(fp.read_text())
        en = (OUT / slug / 'index.html').read_text()
        en_url, zh_url = url_of(slug), url_of('zh/' + slug)
        head = en.split('</head>')[0] + '</head>'
        head = head.replace('<html lang="en-SG"', '<html lang="zh-SG"')
        head = re.sub(r'<title>.*?</title>', f'<title>{html.escape(fr["title"], quote=False)}</title>', head, flags=re.S)
        for attr in ('name="description"', 'property="og:description"', 'name="twitter:description"'):
            head = re.sub(r'(<meta ' + attr + r' content=")[^"]*(")', lambda m: m.group(1) + html.escape(fr['description']) + m.group(2), head)
        for attr in ('property="og:title"', 'name="twitter:title"'):
            head = re.sub(r'(<meta ' + attr + r' content=")[^"]*(")', lambda m: m.group(1) + html.escape(fr['title']) + m.group(2), head)
        head = head.replace(f'<link rel="canonical" href="{en_url}">', f'<link rel="canonical" href="{zh_url}">')
        head = head.replace(f'<meta property="og:url" content="{en_url}">', f'<meta property="og:url" content="{zh_url}">')
        head = head.replace('<meta property="og:locale" content="en_SG">', '<meta property="og:locale" content="zh_SG">')
        # structured data: page-level nodes in Chinese; business/website nodes unchanged
        def ld(m):
            d = json.loads(m.group(1)); tr = fr.get('strings', {})
            def zhurl(u):
                if isinstance(u, str) and u.startswith(ORIGIN + '/') and not u.startswith(ORIGIN + '/zh/') and '/assets/' not in u:
                    path = u[len(ORIGIN) + 1:].split('#')[0].rstrip('/')
                    if path == '' or (OUT / 'zh' / path / 'index.html').exists() or path in ZH_NEW:
                        return u.replace(ORIGIN + '/', ORIGIN + '/zh/', 1)
                return u
            graph = d.get('@graph', [d])
            for node in graph:
                if node.get('@type') in ('Locksmith', 'WebSite'): continue
                def walk(o):
                    if isinstance(o, dict):
                        for k, v in list(o.items()):
                            if k in ('@id', 'url', 'item') and isinstance(v, str): o[k] = zhurl(v)
                            elif k in ('name', 'description', 'serviceType', 'text', 'category') and isinstance(v, str) and v in tr: o[k] = tr[v]
                            elif k == 'inLanguage' and v == 'en-SG': o[k] = 'zh-SG'
                            else: walk(v)
                    elif isinstance(o, list):
                        for x in o: walk(x)
                walk(node)
                if node.get('@type') == 'WebPage': node['name'], node['description'] = fr['title'], fr['description']
                if node.get('@type') == 'FAQPage':
                    qa = re.findall(r'<details[^>]*><summary>(.*?)</summary>\s*(.*?)</details>', fr['main_html'], re.S)
                    clean = lambda s: re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', '', s))).strip()
                    node['mainEntity'] = [{'@type': 'Question', 'name': clean(q), 'acceptedAnswer': {'@type': 'Answer', 'text': clean(a)}} for q, a in qa]
            return '<script type="application/ld+json">' + json.dumps(d, ensure_ascii=False, separators=(',', ':')) + '</script>'
        head = re.sub(r'<script type="application/ld\+json">(.*?)</script>', ld, head, flags=re.S)
        # body: Chinese header/drawer/footer from the Chinese template, translated main
        sprite = en[en.index('<body>'):en.index('<a class="skip"')]
        hdr = part(zh_tpl, r'<header class="hdr[^"]*" data-hdr>', '</header>')
        en_hdr_cls = re.search(r'<header class="(hdr[^"]*)" data-hdr>', en).group(1)
        hdr = re.sub(r'<header class="hdr[^"]*" data-hdr>', f'<header class="{en_hdr_cls}" data-hdr>', hdr).replace(' aria-current="page"', '')
        hdr = hdr.replace('href="/letterbox-lock-price/" hreflang="en-SG"', f'href="/{slug}/" hreflang="en-SG"')
        drawer = part(zh_tpl, r'<div class="drawer" id="drawer"', '</nav>\n  </div>\n</div>')
        drawer = drawer.replace('<a href="/letterbox-lock-price/" lang="en">English</a>', f'<a href="/{slug}/" lang="en">English</a>')
        tail = zh_tpl[zh_tpl.index('<footer class="ftr">'):]
        main = fr['main_html']
        def card_fix(m):   # product cards: reuse the canonical Chinese card (same names, prices and links as the Chinese product pages)
            pid = m.group(2)
            if pid in ZH_CARDS: TALLY['zh-card-canonical'] = TALLY.get('zh-card-canonical', 0) + 1; return m.group(1) + ZH_CARDS[pid] + '</article>'
            return m.group(0)
        main = re.sub(r'(<article class="pcard[^"]*" id="([\w-]+)"[^>]*>).*?</article>', card_fix, main, flags=re.S)
        main = resub(main, r'(data-lightbox="/assets/img/gallery/(job-[\w-]+)\.jpg"[^>]*>\s*<img src="/assets/img/gallery/)(job-[\w-]+)\.jpg"', r'\1\3-640.jpg"', 'gallery-thumbs-zh')
        def wa_fix(m):
            tag = m.group(0); typ = re.search(r'data-wa="(\w+)"', tag)
            if typ and typ.group(1) in ZH_WA: tag = re.sub(r'href="https://wa\.me/[^"]+"', f'href="{ZH_WA[typ.group(1)]}"', tag)
            return tag
        main = re.sub(r'<a [^>]*href="https://wa\.me/[^"]+"[^>]*>', wa_fix, main)
        skip = re.search(r'<a class="skip"[^>]*>.*?</a>', zh_tpl).group(0)
        page = head + '\n' + sprite + skip + '\n' + hdr + '\n' + drawer + '\n<main id="main">' + main + '</main>\n' + tail
        out = OUT / 'zh' / slug / 'index.html'; out.parent.mkdir(parents=True, exist_ok=True); out.write_text(page)
        built_zh.append(slug)

# ---------------------------------------------------------------- G. language links
zh_exists = lambda path: (OUT / 'zh' / path / 'index.html').exists() if path else True
def zh_link_fix(t):
    def a_fix(m):
        attrs, text = m.group(1), m.group(3); path = m.group(2)
        if 'lang="en"' in attrs or 'hreflang=' in attrs: return m.group(0)
        clean = path.split('?')[0].split('#')[0].strip('/')
        if clean.startswith(('assets', 'zh')) or path.startswith('/#'): return m.group(0)
        if zh_exists(clean):
            TALLY['zh-link-repointed'] = TALLY.get('zh-link-repointed', 0) + 1
            return f'<a{attrs.replace(f"href=\"{path}\"", f"href=\"/zh{path}\"")}>{text.replace("（英文）", "")}</a>'
        if '英文' not in text and '<' not in text:
            TALLY['zh-link-labelled-en'] = TALLY.get('zh-link-labelled-en', 0) + 1
            return f'<a{attrs} hreflang="en-SG">{text}（英文）</a>'
        return m.group(0)
    return re.sub(r'<a(\s[^>]*?href="(/[^"]*)"[^>]*)>(.*?)</a>', a_fix, t, flags=re.S)
for p in sorted((OUT / 'zh').rglob('index.html')):
    t = p.read_text(); head, sep, body_ = t.partition('<body>'); p.write_text(head + sep + zh_link_fix(body_))
for slug in built_zh:   # English counterparts point to their new Chinese page
    p = OUT / slug / 'index.html'; t = p.read_text(); en_url, zh_url = url_of(slug), url_of('zh/' + slug)
    t = re.sub(r'<link rel="alternate" hreflang="en-SG"[^>]*>(?:<link rel="alternate" hreflang="zh-SG"[^>]*>)?<link rel="alternate" hreflang="x-default"[^>]*>',
               f'<link rel="alternate" hreflang="en-SG" href="{en_url}"><link rel="alternate" hreflang="zh-SG" href="{zh_url}"><link rel="alternate" hreflang="x-default" href="{en_url}">', t)
    t = rep(t, '<a class="hide-sm" href="/zh/" hreflang="zh-SG"', f'<a class="hide-sm" href="/zh/{slug}/" hreflang="zh-SG"', 'en-lang-switch')
    t = rep(t, '<a href="/zh/" lang="zh">中文</a>', f'<a href="/zh/{slug}/" lang="zh">中文</a>', 'en-drawer-switch')
    p.write_text(t)

# ---------------------------------------------------------------- H. sitemap (every page, real alternates)
old = (SRC / 'sitemap.xml').read_text()
prio = dict(re.findall(r'<loc>([^<]+)</loc><lastmod>[^<]*</lastmod><priority>([^<]+)</priority>', old))
locs = re.findall(r'<loc>([^<]+)</loc>', old)
for slug in built_zh:
    u = url_of('zh/' + slug)
    if u not in locs: locs.append(u); prio[u] = prio.get(url_of(slug), '0.6')
rows = []
for u in locs:
    path = u[len(ORIGIN) + 1:].rstrip('/')
    if not (OUT / path / 'index.html').exists(): PROBLEMS.append(f'sitemap url without page: {u}'); continue
    enp = path[3:] if path.startswith('zh/') else ('' if path == 'zh' else path)
    en_u, zh_u = url_of(enp), url_of('zh/' + enp if enp else 'zh')
    alt = ''
    if (OUT / ('zh/' + enp if enp else 'zh') / 'index.html').exists():
        alt = f'\n    <xhtml:link rel="alternate" hreflang="en-SG" href="{en_u}"/><xhtml:link rel="alternate" hreflang="zh-SG" href="{zh_u}"/><xhtml:link rel="alternate" hreflang="x-default" href="{en_u}"/>'
    rows.append(f'  <url><loc>{u}</loc><lastmod>{TODAY}</lastmod><priority>{prio.get(u, "0.6")}</priority>{alt}</url>')
(OUT / 'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' + '\n'.join(rows) + '\n</urlset>\n')

# ---------------------------------------------------------------- I. cache-busting versions
def v(p): return hashlib.md5(p.read_bytes()).hexdigest()[:10]
vc, ve, vz = v(OUT / 'assets/css/site.css'), v(OUT / 'assets/js/site.js'), v(OUT / 'assets/js/site.zh.js')
for p in OUT.rglob('*.html'):
    t = p.read_text()
    t = re.sub(r'site\.css\?v=\w+', f'site.css?v={vc}', t); t = re.sub(r'site\.js\?v=\w+', f'site.js?v={ve}', t); t = re.sub(r'site\.zh\.js\?v=\w+', f'site.zh.js?v={vz}', t)
    p.write_text(t)

# ---------------------------------------------------------------- J. report
for lbl, n in EXPECT.items():
    if TALLY.get(lbl, 0) != n: PROBLEMS.append(f'replacement "{lbl}": expected {n}, got {TALLY.get(lbl, 0)}')
for r_, (nt, nd) in TITLES.items():
    if nt and TALLY.get('title:' + (r_ or 'home'), 0) < 1: PROBLEMS.append(f'title not applied: {r_ or "home"}')
    if nd and TALLY.get('desc:' + (r_ or 'home'), 0) < 1: PROBLEMS.append(f'description not applied: {r_ or "home"}')
    if nt and len(nt) > 60: PROBLEMS.append(f'title too long ({len(nt)}): {nt}')
    if nd and len(nd) > 160: PROBLEMS.append(f'description too long ({len(nd)}): {r_}')
for r_ in H1S:
    if TALLY.get('h1:' + (r_ or 'home'), 0) != 1: PROBLEMS.append(f'H1 not applied: {r_ or "home"}')
summary = {'stage': STAGE, 'pages': len(list(OUT.rglob('*.html'))), 'zh_built': built_zh, 'photos': [(n, s, a, b, e) for n, s, a, b, e in img_report],
           'tally': TALLY, 'problems': PROBLEMS, 'versions': {'css': vc, 'js': ve, 'zh_js': vz}}
(B / 'build_report.json').write_text(json.dumps(summary, ensure_ascii=False, indent=1))
print(f"pages={summary['pages']} zh_built={len(built_zh)} photos={len(img_report)} problems={len(PROBLEMS)}")
for x in PROBLEMS: print('  PROBLEM:', x)
