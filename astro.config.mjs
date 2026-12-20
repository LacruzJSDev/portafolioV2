// @ts-check
import { defineConfig } from 'astro/config';

// Sitio estático servido por Caddy en un contenedor del VPS (Dockerfile, Caddyfile). Sin servidor ni base de datos.
export default defineConfig({
  site: 'https://portafolio.entramaes.com',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
});
