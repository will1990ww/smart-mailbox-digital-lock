#!/usr/bin/env python3
"""Set the Google Analytics 4 measurement ID for letterboxlock.sg and refresh cache-busting versions.

Usage (run from the folder that contains dist/):
    python3 tools/set_ga4.py G-ABC123XYZ9
    python3 tools/set_ga4.py --off          # remove the ID again

What it does: writes the ID into dist/assets/js/site.js and site.zh.js ("ga4":"..."),
then updates the ?v=... version on every page so browsers download the new script.
"""
import hashlib, re, sys
from pathlib import Path

root = Path(__file__).resolve().parent.parent / 'dist'
if len(sys.argv) != 2: sys.exit(__doc__)
gid = '' if sys.argv[1] == '--off' else sys.argv[1].strip().upper()
if gid and not re.fullmatch(r'G-[A-Z0-9]{4,}', gid): sys.exit(f'"{sys.argv[1]}" is not a GA4 measurement ID (it should look like G-ABC123XYZ9).')

for name in ('site.js', 'site.zh.js'):
    p = root / 'assets/js' / name; t = p.read_text(encoding='utf-8')
    t2, n = re.subn(r'"ga4":"[^"]*"', f'"ga4":"{gid}"', t, count=1)
    if not n: sys.exit(f'Could not find the "ga4" setting in {p}')
    p.write_text(t2, encoding='utf-8')

ver = lambda p: hashlib.md5(p.read_bytes()).hexdigest()[:10]
ve, vz = ver(root / 'assets/js/site.js'), ver(root / 'assets/js/site.zh.js')
pages = 0
for p in root.rglob('*.html'):
    t = p.read_text(encoding='utf-8')
    t2 = re.sub(r'site\.js\?v=\w+', f'site.js?v={ve}', t); t2 = re.sub(r'site\.zh\.js\?v=\w+', f'site.zh.js?v={vz}', t2)
    if t2 != t: p.write_text(t2, encoding='utf-8'); pages += 1
print(f'GA4 ID {"set to " + gid if gid else "removed"}; {pages} pages updated. Deploy the dist/ folder again.')
