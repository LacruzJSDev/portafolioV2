// Comprueba el sitio compilado (dist/) antes de publicar la imagen: cada página indexable tiene un solo <h1>, título,
// descripción propia, canonical y JSON-LD que se puede leer. Falla el CI si algo se rompe.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const files = [];
const walk = (d) => readdirSync(d).forEach((f) => {
  const p = join(d, f);
  statSync(p).isDirectory() ? walk(p) : p.endsWith('index.html') && files.push(p);
});
walk('dist');

const errors = [];
const descs = new Map();
for (const f of files) {
  const s = readFileSync(f, 'utf8');
  const h1 = (s.match(/<h1[\s>]/g) ?? []).length;
  const desc = s.match(/name="description" content="([^"]*)"/)?.[1];
  if (h1 !== 1) errors.push(`${f}: ${h1} <h1>`);
  if (!/<title>[^<]+<\/title>/.test(s)) errors.push(`${f}: sin <title>`);
  if (!desc) errors.push(`${f}: sin description`);
  else descs.set(desc, [...(descs.get(desc) ?? []), f]);
  if (!/rel="canonical"/.test(s)) errors.push(`${f}: sin canonical`);
  const ld = s.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
  if (!ld) errors.push(`${f}: sin JSON-LD`);
  else try { JSON.parse(ld); } catch (e) { errors.push(`${f}: JSON-LD inválido (${e.message})`); }
}
for (const [d, fs] of descs) if (fs.length > 1) errors.push(`description repetida en ${fs.join(', ')}: ${d}`);
for (const f of ['dist/robots.txt', 'dist/sitemap.xml', 'dist/llms.txt', 'dist/404.html', 'dist/og-image.png', ...['index', 'profile', 'experience', 'projects', 'stack'].map((n) => `dist/api/v1/${n}.json`)]) {
  try { statSync(f); } catch { errors.push(`falta ${f}`); }
}
for (const n of ['index', 'profile', 'experience', 'projects', 'stack']) {
  try { JSON.parse(readFileSync(`dist/api/v1/${n}.json`, 'utf8')); } catch (e) { errors.push(`API ${n}: ${e.message}`); }
}
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`SEO correcto en ${files.length} páginas.`);
