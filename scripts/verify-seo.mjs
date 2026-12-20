// Comprueba el sitio exportado (out/) antes de publicar la imagen: cada página tiene un solo <h1>, título,
// descripción propia, canonical y JSON-LD legible; y la API, llms.txt, sitemap y robots existen y son válidos.
// Falla el CI si algo se rompe.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const files = [];
const walk = (d) =>
  readdirSync(d).forEach((f) => {
    const p = join(d, f);
    if (statSync(p).isDirectory()) walk(p);
    // Las páginas de error de Next.js llevan noindex: no cuentan.
    else if (p.endsWith("index.html") && !/^out\/(404|_not-found)\//.test(p)) files.push(p);
  });
walk("out");

const errors = [];
const descs = new Map();
for (const f of files) {
  const s = readFileSync(f, "utf8");
  const h1 = (s.match(/<h1[\s>]/g) ?? []).length;
  const desc = s.match(/name="description" content="([^"]*)"/)?.[1];
  if (h1 !== 1) errors.push(`${f}: ${h1} <h1>`);
  if (!/<title>[^<]+<\/title>/.test(s)) errors.push(`${f}: sin <title>`);
  if (!desc) errors.push(`${f}: sin description`);
  else descs.set(desc, [...(descs.get(desc) ?? []), f]);
  if (!/rel="canonical"/.test(s)) errors.push(`${f}: sin canonical`);
  if (/vercel\.app|icloud\.com/.test(s)) errors.push(`${f}: queda una referencia antigua (vercel.app o iCloud)`);
  const lds = [...s.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  if (!lds.length) errors.push(`${f}: sin JSON-LD`);
  for (const [, ld] of lds) {
    try {
      JSON.parse(ld);
    } catch (e) {
      errors.push(`${f}: JSON-LD inválido (${e.message})`);
    }
  }
}
for (const [d, fs] of descs) if (fs.length > 1) errors.push(`description repetida en ${fs.join(", ")}: ${d}`);

for (const f of ["robots.txt", "sitemap.xml", "llms.txt", "404.html", "opengraph-image", "manifest.webmanifest"]) {
  try {
    statSync(join("out", f));
  } catch {
    errors.push(`falta out/${f}`);
  }
}
for (const n of ["index.json", "profile", "experience", "projects", "stack"]) {
  try {
    const body = JSON.parse(readFileSync(`out/api/v1/${n}`, "utf8"));
    if (!body._meta || !("data" in body)) errors.push(`API ${n}: sin _meta o data`);
  } catch (e) {
    errors.push(`API ${n}: ${e.message}`);
  }
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`SEO y API correctos: ${files.length} páginas, 5 endpoints.`);
