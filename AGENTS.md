# Portafolio de Juan Carlos Lacruz

Sitio estático con Astro en https://portafolio.entramaes.com. Sin servidor, sin base de datos, sin JavaScript en el
navegador y sin nada cargado de otros dominios.

## Reglas del proyecto

- **Fuente única de verdad**: todo el contenido (perfil, experiencia, proyectos, stack, formación) vive en
  `src/data/profile.ts`. De ahí salen el HTML, el JSON-LD, `llms.txt` y la API pública (`/api/v1/*`). Nunca dupliques
  contenido en las páginas.
- **Qué no sale**: OpoTAI es personal y no se publica. Solo proyectos que estén en producción o que el autor apruebe.
- **API pública**: endpoints `src/pages/api/v1/*.json.ts`, generados al compilar. El `Caddyfile` los sirve sin la
  extensión (`/api/v1/profile`) como JSON con CORS abierto. Un endpoint nuevo hay que añadirlo también a la expresión
  `@api` del `Caddyfile`.
- **Maquetación**: todo alineado al mismo borde izquierdo; nada centrado. Secciones en dos columnas (`.row`).
- **SEO**: un `<h1>` por página, canonical, descripción propia y JSON-LD (`Person` enlazado por `@id`).
  `npm run verify` lo comprueba sobre `dist/`; el CI no publica si falla.
- **Cero dependencias de UI** y CSS propio en `src/styles/global.css`.
- Idioma del sitio y del contenido: castellano. Nombre de la empresa actual: «Lãberit», con tilde.
