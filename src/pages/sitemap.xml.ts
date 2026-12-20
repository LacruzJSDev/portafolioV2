import { projects } from '../data/profile';
import { abs } from '../lib';

const BUILT = new Date().toISOString().slice(0, 10);
export const GET = () => {
  const paths = ['/', '/api/', ...projects.map((p) => `/proyectos/${p.slug}/`)];
  const body =
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    paths.map((p) => `  <url><loc>${abs(p)}</loc><lastmod>${BUILT}</lastmod></url>`).join('\n') +
    '\n</urlset>\n';
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
