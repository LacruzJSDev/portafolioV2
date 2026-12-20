# Portafolio — Juan Carlos Lacruz

Desarrollador Full Stack y QA. Web: **https://portafolio.entramaes.com**

Sitio estático con [Astro](https://astro.build): sin servidor, sin base de datos y sin JavaScript en el navegador.
Todo el contenido sale de un único fichero tipado (`src/data/profile.ts`), que genera a la vez la web, los datos
estructurados, `llms.txt` y una API pública de solo lectura:

```bash
curl https://portafolio.entramaes.com/api/v1/profile
```

Endpoints: `/api/v1` · `/api/v1/profile` · `/api/v1/experience` · `/api/v1/projects` · `/api/v1/stack`

## Desarrollo

```bash
npm ci
npm run dev                      # http://localhost:4321
npm run build && npm run verify  # compila y comprueba SEO y API
```

## Publicación

Cada push a `main` ejecuta `.github/workflows/deploy.yml`: compila y verifica, publica la imagen
`ghcr.io/lacruzjsdev/portafolio` (Caddy sirviendo `dist/`) y la despliega en el VPS propio. El `compose.yaml` y la ruta
de Caddy viven en el repo de infraestructura.

`vercel.json` solo redirige (301) el despliegue antiguo de Vercel al dominio nuevo.

Imagen para compartir: `node scripts/make-og.mjs` regenera `public/og-image.png`.
