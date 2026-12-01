import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const site = JSON.parse(readFileSync(new URL('../src/data/site.json', import.meta.url)));
const sandbox = {}; sandbox.globalThis = sandbox;
vm.runInNewContext(readFileSync(new URL('../assets/js/pricing.js', import.meta.url), 'utf8'), sandbox);
const { quote, postalSector, money } = sandbox.LLPricing;
const Q = (lines, access = 'OPEN_WITH_KEY', schedule = 'STANDARD') => quote(lines, { access, schedule }, site.pricing, site.products);

test('single lock, standard', () => assert.equal(Q([{ id: 'P2', qty: 1 }]).total, 50));
test('lost key adds S$25 per unit', () => assert.equal(Q([{ id: 'P1', qty: 1 }], 'LOST_KEY_LOCKED').total, 75));
test('urgent is a flat S$10 per visit', () => assert.equal(Q([{ id: 'P4', qty: 3 }], 'OPEN_WITH_KEY', 'URGENT').total, 190));
test('midnight lost-key digital urgent = S$95', () => assert.equal(Q([{ id: 'P4', qty: 1 }], 'LOST_KEY_LOCKED', 'URGENT').total, 95));
test('5% off from 5 units (locks only)', () => assert.equal(Q([{ id: 'P2', qty: 6 }]).total, 285));
test('10% off from 10 units', () => assert.equal(Q([{ id: 'P8', qty: 12 }]).total, 810));
test('discount never applies to opening fees', () => assert.equal(Q([{ id: 'P2', qty: 5 }], 'LOST_KEY_LOCKED').total, 250 - 12.5 + 125));
test('20+ units needs survey', () => assert.equal(Q([{ id: 'P2', qty: 20 }]).needsSurvey, true));
test('auth required only for locked/jammed', () => {
  assert.equal(Q([{ id: 'P2', qty: 1 }], 'LOST_KEY_LOCKED').needsAuth, true);
  assert.equal(Q([{ id: 'P2', qty: 1 }], 'NEW_MAILBOX').needsAuth, false);
});
test('quantity is clamped 1–100 and unknown ids ignored', () => {
  assert.equal(Q([{ id: 'P2', qty: 0 }]).units, 1);
  assert.equal(Q([{ id: 'P2', qty: 999 }]).units, 100);
  assert.equal(Q([{ id: 'ZZ', qty: 2 }]).units, 0);
});
test('empty order costs nothing, even if urgent', () => assert.equal(Q([], 'OPEN_WITH_KEY', 'URGENT').total, 0));
test('postal sector validation', () => {
  assert.equal(postalSector('520123'), '52');
  assert.equal(postalSector('52'), '52');
  assert.equal(postalSector(' 01 '), '01');
  assert.equal(postalSector('99'), null);
  assert.equal(postalSector('00'), null);
  assert.equal(postalSector('5201'), null);
});
test('money formatting', () => { assert.equal(money(50), 'S$50'); assert.equal(money(492.5), 'S$492.50'); });
