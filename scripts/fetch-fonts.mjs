// Downloads Satoshi (Fontshare, ITF Free Font License) into public/fonts/ if missing.
// The font files are self-hosted by the site but kept out of git, since the licence
// doesn't clearly allow redistributing them in a public repository.
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
const weights = [400, 500, 700];
const dir = 'public/fonts';
if (weights.every((w) => existsSync(`${dir}/satoshi-${w}.woff2`))) process.exit(0);
mkdirSync(dir, { recursive: true });
const css = await (await fetch(`https://api.fontshare.com/v2/css?f[]=satoshi@${weights.join(',')}&display=swap`)).text();
const faces = [...css.matchAll(/@font-face\s*{([^}]*)}/g)].map((m) => m[1]);
for (const w of weights) {
  const face = faces.find((f) => new RegExp(`font-weight:\\s*${w}\\b`).test(f) && /font-style:\s*normal/.test(f)) ?? faces.find((f) => new RegExp(`font-weight:\\s*${w}\\b`).test(f));
  const url = face?.match(/url\('([^']+\.woff2)'\)/)?.[1];
  if (!url) throw new Error(`Satoshi ${w} not found in Fontshare CSS`);
  const res = await fetch(url.startsWith('//') ? `https:${url}` : url);
  if (!res.ok) throw new Error(`Font download failed: ${res.status}`);
  writeFileSync(`${dir}/satoshi-${w}.woff2`, Buffer.from(await res.arrayBuffer()));
  console.log(`fetched satoshi-${w}.woff2`);
}
