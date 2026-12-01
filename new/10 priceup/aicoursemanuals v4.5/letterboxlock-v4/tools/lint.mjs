#!/usr/bin/env node
/**
 * Zero-dependency lint for this project. Complements `npm run typecheck` (TypeScript checkJs with
 * noUnusedLocals catches undefined names, type errors and unused variables).
 * Rules: syntax (node --check), no debugger, no console.log in browser code, no `var`, no loose equality,
 * no trailing whitespace, final newline, no tabs, no hard-coded secrets, no http:// URLs, no Render references,
 * no unfinished TODO/FIXME markers, workflow and config files present.
 */
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative, extname, resolve } from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
const SKIP = new Set(['node_modules', 'dist', '.git', 'originals']);
/** @param {string} dir @returns {string[]} */
const walk = (dir) => readdirSync(dir).flatMap((f) => {
  const p = join(dir, f);
  if (SKIP.has(f)) return [];
  return statSync(p).isDirectory() ? walk(p) : [p];
});
const files = walk(ROOT).filter((f) => ['.mjs', '.js', '.css', '.md', '.yml', '.yaml', '.json', '.jsonc', '.py'].includes(extname(f)));
/** @type {string[]} */
const problems = [];
/** @param {string} f @param {number} n @param {string} msg */
const report = (f, n, msg) => problems.push(`${relative(ROOT, f)}:${n}: ${msg}`);

for (const f of files) {
  const ext = extname(f), rel = relative(ROOT, f).replace(/\\/g, '/'), text = readFileSync(f, 'utf8'), lines = text.split('\n');
  if (text.length && !text.endsWith('\n')) report(f, lines.length, 'missing final newline');
  const isCode = ext === '.mjs' || ext === '.js';
  const isBrowser = rel.startsWith('src/assets/js/');
  const self = rel === 'tools/lint.mjs';
  let inBlock = false;
  lines.forEach((line, i) => {
    const n = i + 1;
    if (/[ \t]+$/.test(line)) report(f, n, 'trailing whitespace');
    if (/\t/.test(line) && ext !== '.md') report(f, n, 'tab character (use spaces)');
    if (!self && /\b(TODO|FIXME|XXX)\b/.test(line)) report(f, n, 'unfinished marker');
    if (!self && /\brender\.com\b|\brender\.yaml\b/i.test(line) && !rel.startsWith('docs/') && !rel.startsWith('tests/')) report(f, n, 'Render reference (Render is not used)');
    if (!self && /(sk_live_|sk_test_|ghp_[A-Za-z0-9]{20}|AKIA[0-9A-Z]{16}|-----BEGIN [A-Z ]*PRIVATE KEY)/.test(line)) report(f, n, 'possible secret');
    if (!isCode || self) return;
    const code = line.replace(/'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|`(?:\\.|[^`\\])*`/g, "''").replace(/\/\/.*$/, '');
    if (inBlock) { if (code.includes('*/')) inBlock = false; return; }
    if (/^\s*\/\*/.test(code) && !code.includes('*/')) { inBlock = true; return; }
    if (/^\s*\*/.test(code)) return;
    if (/\bdebugger\b/.test(code)) report(f, n, 'debugger statement');
    if (isBrowser && /\bconsole\.log\(/.test(code)) report(f, n, 'console.log in browser code');
    if (/(^|[^.\w])var\s/.test(code)) report(f, n, 'use let/const instead of var');
    if (/[^=!<>]==[^=]|!=[^=]/.test(code)) report(f, n, 'use === / !==');
    if (/['"]http:\/\/(?!localhost|127\.0\.0\.1|x'|www\.sitemaps\.org|www\.w3\.org)/.test(line)) report(f, n, 'insecure http:// URL');
  });
  if (isCode) {
    try { execFileSync(process.execPath, ['--check', f], { stdio: 'pipe' }); }
    catch (e) { report(f, 1, 'syntax error: ' + String(e.stderr || e.message).split('\n').find((l) => l.trim())); }
  }
}
for (const need of ['wrangler.jsonc', '.github/workflows/ci.yml', '.gitignore', '.env.example', 'package.json'])
  if (!existsSync(join(ROOT, need))) problems.push(`${need}: required file missing`);

if (problems.length) { console.log(problems.join('\n')); console.log(`\n✗ ${problems.length} lint problem(s) in ${files.length} files`); process.exit(1); }
console.log(`✓ Lint: ${files.length} files, 0 problems`);
