# Portafolio — Juan Carlos Lacruz

Desarrollador Full Stack y QA. **https://portafolio.entramaes.com**

Portafolio construido como un **sistema en producción**: la experiencia es un historial de deploys, los proyectos son
servicios (con su arquitectura y sus decisiones de diseño) y el stack es un manifiesto de dependencias. Comparte la
identidad visual de [Entramaes](https://entramaes.com), mi estudio.

## API pública

El portafolio expone su propia API REST, versionada y de solo lectura:

```bash
curl https://portafolio.entramaes.com/api/v1/profile
```

Endpoints: `/api/v1` · `/api/v1/profile` · `/api/v1/experience` · `/api/v1/projects` · `/api/v1/stack`

La misma fuente de datos tipada (`data/profile.ts`) genera el HTML, el JSON-LD, `llms.txt` y la API.

## Stack

- Next.js (App Router) en **exportación estática** + TypeScript + Tailwind CSS 4
- Servido por Caddy en un contenedor de mi propio VPS: sin servidor Node, sin base de datos
- SEO y GEO: JSON-LD (Person, SoftwareApplication, BreadcrumbList), sitemap, robots abierto a rastreadores de IA,
  `llms.txt` y Open Graph generado al compilar
- Paleta de comandos ⌘K sin dependencias; JavaScript mínimo

## Desarrollo

```bash
npm ci
npm run dev                      # http://localhost:3000
npm run build && npm run verify  # exporta a out/ y comprueba SEO y API
```

## Publicación

Cada push a `main` ejecuta `.github/workflows/deploy.yml`: compila y verifica, publica la imagen
`ghcr.io/lacruzjsdev/portafolio` y la despliega en el VPS. El `compose.yaml` y la ruta de Caddy viven en el repo de
infraestructura. `vercel.json` solo redirige (301) el despliegue antiguo de Vercel al dominio nuevo.
