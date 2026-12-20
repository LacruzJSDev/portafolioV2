// Genera public/og-image.png (1200x630): nombre, puesto y URL sobre el fondo del sitio. Usa `sharp`, que ya instala
// Astro. Ejecútalo si cambian el nombre o el puesto: `node scripts/make-og.mjs`, y sube el PNG.
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';

const out = fileURLToPath(new URL('../public/og-image.png', import.meta.url));
const grid = Array.from({ length: 20 }, (_, i) => `<path d="M${i * 64} 0V630M0 ${i * 64}H1200" stroke="#1a1d23" stroke-width="1"/>`).join('');
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="#0a0b0d"/>${grid}
  <circle cx="92" cy="178" r="9" fill="#4ade80"/>
  <text x="116" y="187" font-family="Menlo, monospace" font-size="26" fill="#9aa3af">QA en Lãberit · Valencia</text>
  <text x="80" y="320" font-family="Helvetica, Arial, sans-serif" font-size="92" font-weight="700" fill="#e8eaed">Juan Carlos Lacruz</text>
  <text x="80" y="390" font-family="Menlo, monospace" font-size="38" fill="#ffb224">Desarrollador Full Stack y QA</text>
  <text x="80" y="540" font-family="Menlo, monospace" font-size="28" fill="#6b7380">portafolio.entramaes.com</text>
</svg>`;
await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(out);
console.log('ok', out);
