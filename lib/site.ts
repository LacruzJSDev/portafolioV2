/**
 * Configuración global del sitio. El dominio se cambia solo aquí y todo el SEO (canonical, sitemap, OG, JSON-LD) le
 * sigue.
 */
export const site = {
  url: "https://portafolio.entramaes.com",
  name: "Juan Carlos Lacruz · Desarrollador Full Stack y QA",
  shortName: "Juan Carlos Lacruz",
  description:
    "Juan Carlos Lacruz, desarrollador full stack y QA en Valencia. NestJS, React/Next.js, Kotlin Multiplatform y PostgreSQL. Construyo software, lo pruebo y lo pongo en producción en mi propio servidor. Este portafolio expone su propia API pública.",
  locale: "es_ES",
  author: "Juan Carlos Lacruz Lacruz",
  email: "info@entramaes.com",
  github: "https://github.com/LacruzJSDev",
  linkedin: "https://www.linkedin.com/in/juan-carlos-lacruz-lacruz/",
  studio: "https://entramaes.com",
  location: "Valencia, España",
  keywords: [
    "desarrollador full stack",
    "QA",
    "desarrollador web Valencia",
    "React",
    "Next.js",
    "NestJS",
    "Kotlin Multiplatform",
    "PostgreSQL",
    "Playwright",
    "Juan Carlos Lacruz",
  ],
} as const;

export const apiBase = "/api/v1";

/** Identificador estable de la persona en el JSON-LD, para enlazarla desde otras webs (entramaes.com). */
export const personId = `${site.url}/#persona`;
