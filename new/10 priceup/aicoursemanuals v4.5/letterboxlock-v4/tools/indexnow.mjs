#!/usr/bin/env node
/** Notify Bing (IndexNow) about every URL in dist/sitemap.xml. Needs INDEXNOW_KEY and a deployed site. */
import { readFileSync } from 'node:fs';
const key = process.env.INDEXNOW_KEY;
if (!key) { console.error('Set INDEXNOW_KEY first (same value as the Cloudflare build variable).'); process.exit(1); }
const urls = [...readFileSync(new URL('../dist/sitemap.xml', import.meta.url), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const host = new URL(urls[0]).host;
const r = await fetch('https://api.indexnow.org/indexnow', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ host, key, keyLocation: `https://${host}/${key}.txt`, urlList: urls }) });
console.log(`IndexNow: HTTP ${r.status} for ${urls.length} URLs`);
