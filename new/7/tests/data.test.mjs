import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const site = JSON.parse(readFileSync(new URL('../src/data/site.json', import.meta.url)));
const rv = JSON.parse(readFileSync(new URL('../src/data/reviews.json', import.meta.url)));

test('price range matches products', () => {
  const prices = site.products.map(p => p.price);
  assert.equal(site.pricing.from, Math.min(...prices));
  assert.equal(site.pricing.to, Math.max(...prices));
});
test('7 of 9 models are battery-free (claimed on the site)', () => assert.equal(site.products.filter(p => p.power === 'none').length, 7));
test('product ids are unique P1–P9', () => assert.deepEqual(site.products.map(p => p.id), ['P1', 'P2', 'P3', 'P4', 'P5', 'P6', 'P7', 'P8', 'P9']));
test('every review has a public source', () => rv.reviews.forEach(r => assert.ok(['Google', 'Carousell'].includes(r.source), r.author)));
test('rail data has no duplicate stations within a line', () => site.rail.forEach(l => assert.equal(new Set(l.stations).size, l.stations.length, l.code)));
test('recent stations present', () => {
  const all = site.rail.flatMap(l => l.stations);
  for (const s of ['Punggol Coast', 'Hume', 'Keppel', 'Cantonment', 'Prince Edward Road']) assert.ok(all.includes(s), s);
});
