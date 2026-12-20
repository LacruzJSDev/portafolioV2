<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Portafolio de Juan Carlos Lacruz

Concepto: portafolio como "sistema en producción". La experiencia es un historial de deploys, los proyectos son servicios y el stack es un manifiesto de dependencias.

## Reglas del proyecto

- **Fuente única de verdad**: todo el contenido del CV vive en `data/profile.ts` y alimenta tanto el HTML como la API pública (`app/api/v1/*`). Nunca dupliques contenido en las páginas.
- **Configuración del sitio** (dominio, email, redes): `lib/site.ts`. El dominio se cambia solo ahí.
- **SEO primero**: contenido siempre visible para crawlers (nada de opacidad 0 hasta hacer scroll), HTML semántico, JSON-LD, sitemap/robots/manifest generados por convención de App Router.
- **Cero dependencias de UI**: sin librerías de animación ni de componentes. CSS moderno en `app/globals.css` (tokens de diseño con variables CSS) y JavaScript mínimo en cliente (solo `CommandPalette` y `CopyCurl`).
- **Identidad visual de Entramaes**: crema y terracota, Playfair Display en titulares, Inter en texto y JetBrains
  Mono para los detalles de "sistema" (comandos, versiones, estados). Tokens en `app/globals.css`; el terminal es
  oscuro en los dos temas. Todo alineado al borde izquierdo; secciones en dos columnas (título | contenido).
- **Exportación estática** (`output: "export"`): `next build` deja el sitio en `out/` y lo sirve Caddy en el VPS
  (`Dockerfile`, `Caddyfile`). Nada de funciones de servidor: route handlers con `dynamic = "force-static"`.
- **API pública**: `app/api/v1/*/route.ts` se compilan como ficheros JSON sin extensión; el índice vive en
  `app/api/v1/index.json/` porque un fichero `/api/v1` chocaría con la carpeta. El `Caddyfile` los sirve como JSON
  con CORS abierto en sus URLs de siempre; un endpoint nuevo se añade también a la expresión `@api`.
- **Qué no sale**: OpoTAI es personal y no se publica. Solo proyectos en producción o que el autor apruebe. La empresa
  actual se escribe «Lãberit», con tilde.
- **Cabeceras HTTP solo ASCII** (los em-dashes rompen ByteString). Las pone el `Caddyfile`.
- `npm run verify` comprueba SEO y API sobre `out/`; el CI no publica si falla.
- Idioma del sitio y del código de contenido: castellano.
