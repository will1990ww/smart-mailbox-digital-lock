/** WCAG AA contrast for the colour pairs used in src/assets/css/site.css. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const css = readFileSync(new URL('../src/assets/css/site.css', import.meta.url), 'utf8');
/** @param {string} name */
const v = (name) => { const m = css.match(new RegExp(`--${name}:(#[0-9a-f]{6})`, 'i')); assert.ok(m, `--${name} defined`); return m[1]; };
/** @param {string} hex */
const lum = (hex) => { const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
/** @param {string} a @param {string} b */
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

test('colour pairs meet WCAG AA', () => {
  const W = '#ffffff';
  const pairs = [['ink', W], ['ink-2', W], ['muted', W], ['muted', v('soft')], ['brand', W], ['brand-2', W], ['brand-2', v('soft')], [W, 'wa'], [W, 'wa-d'], [W, 'brand'], ['err', W], ['ink', 'accent'], ['focus', W]];
  for (const [a, b] of pairs) {
    const fa = a.startsWith('#') ? a : v(a), fb = b.startsWith('#') ? b : v(b), r = ratio(fa, fb);
    console.log(`  ${a} on ${b}: ${r.toFixed(2)}:1`);
    assert.ok(r >= 4.5, `${a} on ${b} = ${r.toFixed(2)}:1 (needs 4.5)`);
  }
});
