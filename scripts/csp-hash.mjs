// Prints the CSP script-src hash(es) for inline scripts in dist/ (the palette engine).
// Re-run after changing src/scripts/engine.js and update the Apache CSP header to match.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
const hashes = new Set();
const walk = (d) => readdirSync(d).forEach((f) => {
  const p = join(d, f);
  if (statSync(p).isDirectory()) return walk(p);
  if (!p.endsWith('.html')) return;
  for (const m of readFileSync(p, 'utf8').matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g))
    hashes.add(`'sha256-${createHash('sha256').update(m[1]).digest('base64')}'`);
});
walk('dist');
console.log([...hashes].join(' '));
