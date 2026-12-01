#!/usr/bin/env node
// Packs ONLY the files your web host needs into deploy/letterboxlock-site.zip
// (no src/, tests/, tools/ or build scripts). Run after `npm run build`.
import { cpSync, rmSync, mkdirSync, existsSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execSync } from 'node:child_process';

const ROOT = dirname(fileURLToPath(import.meta.url));
const STAGE = join(ROOT, 'deploy', 'site');
const ZIP = join(ROOT, 'deploy', 'letterboxlock-site.zip');
const EXCLUDE = new Set(['src', 'tests', 'tools', 'deploy', 'preview', 'docs', 'node_modules', '.git', '.github', 'build.mjs', 'build-pages.mjs',
  'checks.mjs', 'serve.mjs', 'package.mjs', 'package.json', 'package-lock.json', 'README.md', 'CHANGELOG.md', 'START-HERE.txt', '.gitignore']);

rmSync(STAGE, { recursive: true, force: true }); rmSync(ZIP, { force: true });
mkdirSync(STAGE, { recursive: true });
for (const f of readdirSync(ROOT)) if (!EXCLUDE.has(f)) cpSync(join(ROOT, f), join(STAGE, f), { recursive: true });
if (!existsSync(join(STAGE, 'index.html'))) { console.error('✖ Run `npm run build` first.'); process.exit(1); }
try {
  if (process.platform === 'win32') execSync(`powershell -NoProfile -Command "Compress-Archive -Path '${STAGE}\\*' -DestinationPath '${ZIP}' -Force"`, { stdio: 'inherit' });
  else execSync(`cd "${STAGE}" && zip -qr "${ZIP}" .`, { stdio: 'inherit' });
  console.log('✔ deploy/letterboxlock-site.zip ready — upload its contents to your web root.');
} catch { console.log('✔ Files staged in deploy/site/ — upload that folder (zip tool not found).'); }
