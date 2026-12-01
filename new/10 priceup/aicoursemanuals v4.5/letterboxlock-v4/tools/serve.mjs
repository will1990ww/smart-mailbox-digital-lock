#!/usr/bin/env node
/**
 * Local preview of dist/ that imitates Cloudflare static assets:
 *   _redirects (exact rules), _headers (path rules with /* wildcards), auto-trailing-slash, 404.html with status 404.
 * It is an approximation for testing, not Cloudflare itself. Usage: node tools/serve.mjs [port]
 */
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { readFileSync, existsSync } from 'node:fs';
import { join, extname, normalize, sep, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)), 'dist');
/** @type {Record<string, string>} */
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8', '.webmanifest': 'application/manifest+json' };
const port = Number(process.argv[2]) || 8080;

/** Parse dist/_redirects into a map of exact source path → [destination, status]. */
function loadRedirects() {
  /** @type {Map<string, [string, number]>} */
  const map = new Map();
  const f = join(ROOT, '_redirects');
  if (!existsSync(f)) return map;
  for (const line of readFileSync(f, 'utf8').split('\n')) {
    const t = line.trim();
    if (!t || t.startsWith('#')) continue;
    const [from, to, code] = t.split(/\s+/);
    if (!map.has(from)) map.set(from, [to, Number(code) || 302]);
  }
  return map;
}

/** Parse dist/_headers into [{ pattern: RegExp, headers: [name, value][] }]. */
function loadHeaders() {
  /** @type {{ pattern: RegExp, headers: [string, string][] }[]} */
  const rules = [];
  const f = join(ROOT, '_headers');
  if (!existsSync(f)) return rules;
  /** @type {{ pattern: RegExp, headers: [string, string][] } | null} */
  let cur = null;
  for (const line of readFileSync(f, 'utf8').split('\n')) {
    if (!line.trim() || line.trim().startsWith('#')) continue;
    if (!/^\s/.test(line)) {
      cur = { pattern: new RegExp('^' + line.trim().replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*') + '$'), headers: [] };
      rules.push(cur);
    } else if (cur) {
      const i = line.indexOf(':');
      cur.headers.push([line.slice(0, i).trim(), line.slice(i + 1).trim()]);
    }
  }
  return rules;
}

export function startServer(p = port) {
  const redirects = loadRedirects(), headerRules = loadHeaders();
  const server = createServer(async (req, res) => {
    const path = decodeURIComponent(new URL(req.url || '/', 'http://x').pathname);
    for (const r of headerRules) if (r.pattern.test(path)) for (const [k, v] of r.headers) res.setHeader(k, v);
    const rd = redirects.get(path);
    if (rd) { res.writeHead(rd[1], { Location: rd[0] }); res.end(); return; }
    let file = normalize(join(ROOT, path));
    if (file !== ROOT && !file.startsWith(ROOT + sep)) { res.writeHead(400); res.end(); return; }
    if (/(^|\/)_(headers|redirects)$/.test(path)) file = join(ROOT, '__not_served__');
    try {
      let s = await stat(file);
      if (s.isDirectory()) {
        if (!path.endsWith('/')) { res.writeHead(307, { Location: path + '/' }); res.end(); return; }
        file = join(file, 'index.html'); s = await stat(file);
      }
      res.writeHead(200, { 'Content-Type': TYPES[extname(file)] || 'application/octet-stream' });
      res.end(await readFile(file));
    } catch {
      res.writeHead(404, { 'Content-Type': TYPES['.html'] });
      res.end(await readFile(join(ROOT, '404.html')).catch(() => 'Not found'));
    }
  });
  return new Promise((r) => server.listen(p, () => r(server)));
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await startServer();
  console.log(`Preview: http://localhost:${port}  (Ctrl+C to stop)`);
}
