#!/usr/bin/env node
// Add a genuine review copied from Google or Carousell:  npm run review:add
// Copy the wording EXACTLY as published. Never edit or invent reviews.
import { readFileSync, writeFileSync } from 'node:fs';
import { createInterface } from 'node:readline/promises';
const FILE = new URL('../src/data/reviews.json', import.meta.url);
const rl = createInterface({ input: process.stdin, output: process.stdout });
const data = JSON.parse(readFileSync(FILE, 'utf8'));
const source = (await rl.question('Source (Google/Carousell) [Google]: ')).trim() || 'Google';
const author = (await rl.question('Reviewer name exactly as shown: ')).trim();
const rating = Number((await rl.question('Stars 1–5 (Enter to skip): ')).trim()) || undefined;
const date = (await rl.question('Month (YYYY-MM): ')).trim();
const text = (await rl.question('Review text (paste unedited): ')).trim();
const job = (await rl.question('Job / model if known (optional): ')).trim();
rl.close();
if (!author || !text) { console.error('Author and text are required.'); process.exit(1); }
data.reviews.unshift({ author, source, ...(rating ? { rating } : {}), date, text, job });
writeFileSync(FILE, JSON.stringify(data, null, 1) + '\n');
console.log(`✔ Added review by ${author}. Now run: npm run build`);
