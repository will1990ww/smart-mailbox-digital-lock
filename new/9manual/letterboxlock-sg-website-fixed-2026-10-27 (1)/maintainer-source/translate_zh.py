#!/usr/bin/env python3
"""Translate the 14 English-only pages into Singapore Simplified Chinese (zh-SG).

Source of truth: build/site/<slug>/index.html (English, already fixed by build.py).
Style reference: build/zh_ref/<slug>.txt (wording of the current live Chinese page).
Output: build/zh_frag/<slug>.json  {title, description, main_html, strings{en: zh}}
Each result is validated (identical tag structure and non-text attributes, all S$ prices kept) and retried with feedback.
"""
import json, re, sys, time
from html.parser import HTMLParser
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
from openai import OpenAI

B = Path('/home/ubuntu/letterbox_audit/build'); SITE, REF, OUT = B / 'site', B / 'zh_ref', B / 'zh_frag'
OUT.mkdir(exist_ok=True)
MODEL = 'gpt-6.1-sol'
SLUGS = sys.argv[1:] or ['24-hour-letterbox-locksmith', 'mailbox-lock-replacement', 'letterbox-lock-installation', 'interior-designers-developers',
                         'hdb-letterbox-lock', 'condo-mailbox-lock', 'group-letterbox-lock-replacement', 'compatibility-guide', 'repair-or-replace',
                         'about', 'privacy-policy', 'terms', 'warranty', 'cancellation']
LEGAL = {'privacy-policy', 'terms', 'warranty', 'cancellation'}
TEXT_ATTRS = {'alt', 'title', 'aria-label', 'placeholder', 'data-cap', 'content'}
client = OpenAI(timeout=900, max_retries=2)

SYSTEM = """You are a senior Chinese copywriter-translator for the Singapore market. You localise web pages for a letterbox lock supply-and-installation business (letterboxlock.sg) into Simplified Chinese as used in Singapore (zh-SG).

OUTPUT: JSON with title, description, main_html and strings.

HTML RULES (strict, the result is validated automatically):
- main_html must contain exactly the same elements, in the same order and nesting, with the same tag names, attribute names and attribute values as the source.
- Translate only human-visible text nodes and the values of these attributes: alt, title, aria-label, placeholder, data-cap.
- Never change href, src, srcset, class, id, style, datetime, width, height, data-* (other than data-cap), or any URL. Leave English URLs exactly as they are; links are localised later.
- Keep HTML entities valid. Do not add or remove elements, line breaks or comments. Do not wrap in code fences.

CONTENT RULES:
- The English source is authoritative for every fact, price, number, time, condition and promise. Never add claims, guarantees, numbers or superlatives that the English does not contain. Never drop a condition or qualifier.
- Keep every S$ amount, number, percentage meaning, model code (P1 to P9), phone number and unit exactly. Bulk discounts: “5% off” may be written as “95 折”, “10% off” as “9 折”, matching the existing Chinese site.
- Brand and official terms stay as written: WhatsApp, PayNow, Carousell, Google, HDB, BTO, MCST, PDPA, LRT, MRT.
- Write natural, concise, persuasive Singapore Chinese that a 30 to 70 year old HDB or condo resident understands at a glance. Do not translate word for word; avoid translationese and English-style plus signs between nouns.
- Use full-width Chinese punctuation in Chinese sentences. Keep a space between Chinese characters and numbers or Latin words, as the site already does (S$50 起, 24 小时, 1 年, 15–30 分钟).
- Terminology (use consistently): letterbox / mailbox = 信箱 (never 邮箱); letterbox lock = 信箱锁; replace the lock = 换信箱锁 / 信箱锁更换; lost key = 信箱钥匙丢了 / 钥匙丢失; no-battery combination lock = 免电池密码信箱锁; digital lock = 电子密码信箱锁; keyed lock = 钥匙锁; HDB = 组屋 (first mention 组屋（HDB）); BTO = 预购组屋（BTO） at first mention, then BTO; condo = 共管公寓（Condo） at first mention, then 公寓; MCST = 管理委员会（MCST）; town council = 市镇理事会; HDB Board = 建屋局; landed home = 有地住宅; interior designer = 室内设计师; contractor = 承包商; developer = 发展商; installed = 含安装; pay after it works = 装好确认后才付款; written quote = 书面报价; warranty = 保修; urgent = 紧急; call-out = 上门; postal code = 邮编; postal sector = 邮区; block = 座; unit = 单位.
- A reference text from the current Chinese page may be supplied. Reuse its good, natural wording where it covers the same point, but where it conflicts with the English source, follow the English source.
- Legal pages (privacy policy, terms, warranty, cancellation): translate precisely and completely, in clear plain Chinese; do not soften or add obligations.

title: Chinese page title, at most 30 Chinese characters, leading with the main search phrase a Singapore Chinese speaker would type (e.g. 组屋信箱锁, 换信箱锁, 信箱锁安装, 24 小时信箱锁), and including a price or key benefit when the English title has one. Use ｜ as separator.
description: Chinese meta description of 60 to 85 Chinese characters, factual, with the price and main benefit from the source.
strings: translate each provided English structured-data string (breadcrumb names, service names, descriptions). Return one item per input string, with en copied exactly."""

class Shape(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True); self.tags = []; self.text = []
    def handle_starttag(self, tag, attrs):
        self.tags.append((tag, tuple(sorted((k, v) for k, v in attrs if k not in TEXT_ATTRS))))
    def handle_startendtag(self, tag, attrs): self.handle_starttag(tag, attrs)
    def handle_endtag(self, tag): self.tags.append(('/' + tag, ()))
    def handle_data(self, d): self.text.append(d)
def shape(h): p = Shape(); p.feed(h); p.close(); return p
money = lambda s: set(re.findall(r'S\$\s?\d[\d,]*(?:\.\d+)?', s))

def ld_strings(page):
    out = []
    for m in re.finditer(r'<script type="application/ld\+json">(.*?)</script>', page, re.S):
        d = json.loads(m.group(1))
        for node in d.get('@graph', [d]):
            if node.get('@type') in ('Locksmith', 'WebSite', 'WebPage', 'FAQPage'): continue
            def walk(o):
                if isinstance(o, dict):
                    for k, v in o.items():
                        if k in ('name', 'description', 'serviceType', 'text', 'category') and isinstance(v, str) and re.search('[A-Za-z]{3}', v): out.append(v)
                        else: walk(v)
                elif isinstance(o, list):
                    for x in o: walk(x)
            walk(node)
    return list(dict.fromkeys(out))

def validate(en_main, zh, strings):
    errs = []
    a, b = shape(en_main), shape(zh['main_html'])
    if a.tags != b.tags:
        for i, (x, y) in enumerate(zip(a.tags, b.tags)):
            if x != y: errs.append(f'Element/attribute mismatch at element #{i}: source has {x}, yours has {y}.'); break
        if len(a.tags) != len(b.tags): errs.append(f'Element count differs: source {len(a.tags)}, yours {len(b.tags)}.')
    me, mz = money(' '.join(a.text)), money(' '.join(b.text))
    if me - mz: errs.append(f'Missing price amounts: {sorted(me - mz)}.')
    if mz - me: errs.append(f'Price amounts not in the source: {sorted(mz - me)}.')
    got = {s['en'] for s in zh['strings']}
    if set(strings) - got: errs.append(f'Missing strings: {sorted(set(strings) - got)[:5]}.')
    if not zh['title'] or len(zh['title']) > 34: errs.append(f'Title must be 1 to 30 characters (yours: {len(zh["title"])}).')
    if not 40 <= len(zh['description']) <= 100: errs.append(f'Description must be 60 to 85 characters (yours: {len(zh["description"])}).')
    return errs

SCHEMA = {'type': 'object', 'additionalProperties': False, 'required': ['title', 'description', 'main_html', 'strings'], 'properties': {
    'title': {'type': 'string'}, 'description': {'type': 'string'}, 'main_html': {'type': 'string'},
    'strings': {'type': 'array', 'items': {'type': 'object', 'additionalProperties': False, 'required': ['en', 'zh'], 'properties': {'en': {'type': 'string'}, 'zh': {'type': 'string'}}}}}}

def run(slug):
    page = (SITE / slug / 'index.html').read_text()
    en_main = re.search(r'<main id="main">(.*)</main>', page, re.S).group(1)
    title = re.search(r'<title>(.*?)</title>', page, re.S).group(1)
    desc = re.search(r'<meta name="description" content="([^"]*)"', page).group(1)
    strings = ld_strings(page)
    ref = (REF / f'{slug}.txt').read_text() if (REF / f'{slug}.txt').exists() else ''
    user = (f'PAGE: https://www.letterboxlock.sg/{slug}/\nENGLISH TITLE: {title}\nENGLISH DESCRIPTION: {desc}\n\n'
            f'STRUCTURED-DATA STRINGS TO TRANSLATE (JSON array):\n{json.dumps(strings, ensure_ascii=False)}\n\n'
            f'REFERENCE: CURRENT CHINESE PAGE TEXT (style and terminology only; facts may be outdated):\n{ref[:6000]}\n\n'
            f'ENGLISH main_html TO TRANSLATE:\n{en_main}')
    msgs = [{'role': 'system', 'content': SYSTEM}, {'role': 'user', 'content': user}]
    last = None
    for attempt in range(1, 4):
        t0 = time.time()
        r = client.chat.completions.create(model=MODEL, messages=msgs, reasoning_effort='medium', max_completion_tokens=60000,
                                           response_format={'type': 'json_schema', 'json_schema': {'name': 'zh_page', 'strict': True, 'schema': SCHEMA}})
        c = r.choices[0]
        if c.finish_reason != 'stop' or not c.message.content:
            last = f'finish_reason={c.finish_reason}'; continue
        zh = json.loads(c.message.content)
        errs = validate(en_main, zh, strings)
        if not errs:
            if slug in LEGAL:   # Chinese is a convenience translation; English prevails
                zh['main_html'] = re.sub(r'(</h1>)', r'\1' + f'<p class="lead">本页为中文译本，仅供参考；如与<a href="/{slug}/" hreflang="en-SG" lang="en">英文版本</a>有任何出入，以英文版本为准。</p>', zh['main_html'], count=1)
            zh['strings'] = {s['en']: s['zh'] for s in zh['strings']}
            zh['meta'] = {'model': MODEL, 'attempts': attempt, 'seconds': round(time.time() - t0), 'usage': getattr(r.usage, 'total_tokens', None)}
            (OUT / f'{slug}.json').write_text(json.dumps(zh, ensure_ascii=False, indent=1))
            return slug, 'ok', attempt
        last = errs
        msgs = msgs[:2] + [{'role': 'assistant', 'content': c.message.content},
                           {'role': 'user', 'content': 'Validation failed. Fix these problems and return the complete corrected JSON:\n- ' + '\n- '.join(errs)}]
    return slug, 'FAILED', last

if __name__ == '__main__':
    with ThreadPoolExecutor(5) as ex:
        for res in ex.map(run, SLUGS):
            print(*res, flush=True)
