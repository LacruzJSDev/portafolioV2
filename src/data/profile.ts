/**
 * Fuente única de verdad del portafolio: alimenta el HTML, el JSON-LD, llms.txt y la API pública (/api/v1/*).
 * Nunca dupliques contenido en las páginas.
 */

export const site = {
  url: 'https://portafolio.entramaes.com',
  title: 'Juan Carlos Lacruz · Desarrollador Full Stack y QA',
  description:
    'Juan Carlos Lacruz, desarrollador full stack y QA en Valencia. TypeScript, React, NestJS, Kotlin Multiplatform y PostgreSQL. Construyo software, lo pruebo y lo pongo en producción en mi propio servidor.',
  locale: 'es_ES',
  email: 'info@entramaes.com',
  github: 'https://github.com/LacruzJSDev',
  linkedin: 'https://www.linkedin.com/in/juan-carlos-lacruz-lacruz',
  studio: 'https://entramaes.com',
} as const;

export const profile = {
  name: 'Juan Carlos Lacruz Lacruz',
  shortName: 'Juan Carlos Lacruz',
  role: 'Desarrollador Full Stack y QA',
  location: 'Valencia, España',
  summary:
    'Desarrollador web full stack con dos años en producción en Scais CRM (NestJS, React/Next.js, PostgreSQL y MongoDB) y, desde noviembre de 2026, QA en Lãberit. Fuera del trabajo construyo y mantengo Sobre-IO, una app de presupuesto por sobres para Android y web, y el servidor propio donde vive. Trabajo a diario con IA: sé dirigirla, reconocer cuándo se inventa algo y comprobar lo que produce antes de darlo por bueno.',
  intro:
    'Construyo software y lo pruebo. Dos años desarrollando un CRM en producción, ahora en QA, y un proyecto propio llevado de la base de datos al servidor.',
  principles: [
    'Probar como parte del trabajo, no al final: tests unitarios, de base de datos y de extremo a extremo.',
    'Código mantenible: componentes reutilizables, esquemas bien pensados y decisiones documentadas.',
    'Saber qué pasa en producción: logs, métricas y alertas antes de que lo note un usuario.',
    'IA para acelerar, verificando siempre lo que produce: contexto preciso, revisión del resultado y pruebas que confirman que funciona.',
  ],
  languages: [
    { name: 'Castellano', level: 'nativo' },
    { name: 'Valenciano', level: 'alto' },
    { name: 'Alemán', level: 'alto' },
    { name: 'Inglés', level: 'medio' },
  ],
} as const;

export interface Job {
  role: string;
  org: string;
  start: string; // AAAA-MM, para el JSON-LD y la API
  end?: string;
  period: string;
  summary: string;
  points: string[];
}

export const experience: Job[] = [
  {
    role: 'QA',
    org: 'Lãberit',
    start: '2026-11',
    period: 'Noviembre 2026 — actualidad',
    summary: 'Pruebas manuales de aplicaciones de cliente, con la automatización en Playwright como siguiente paso.',
    points: [],
  },
  {
    role: 'Desarrollador Web Full Stack',
    org: 'Scais CRM',
    start: '2024',
    end: '2026',
    period: '2024 — 2026',
    summary: 'Producto CRM en producción: API REST con NestJS y aplicación React/Next.js, en un equipo Scrum.',
    points: [
      'Desarrollo de nuevas funcionalidades y mantenimiento sobre la API REST en NestJS y la aplicación React/Next.js.',
      'Diseño de nuevas tablas en PostgreSQL y colecciones en MongoDB para ampliar funcionalidades y mejorar el rendimiento.',
      'Tests con Vitest y Jest en entornos dockerizados para desplegar con estabilidad.',
      'Unificación y refactorización de componentes para reutilizar más y duplicar menos.',
      'Interfaces a partir de diseños en Figma con Tailwind CSS.',
    ],
  },
];

export const education = [
  {
    title: 'Grado Superior en Desarrollo de Aplicaciones Multiplataforma (DAM)',
    org: 'A distancia',
    period: '2025 — actualidad',
  },
  {
    title: 'Bootcamp de Desarrollo Web Full Stack',
    org: 'The Bridge / EDEM',
    period: '2024',
  },
] as const;

export interface Project {
  slug: string;
  name: string;
  kind: string;
  tagline: string;
  description: string;
  role: string;
  stack: string[];
  points: string[];
  url?: string;
  urlLabel?: string;
  repo?: string;
  year: string;
}

export const projects: Project[] = [
  {
    slug: 'sobre-io',
    name: 'Sobre-IO',
    kind: 'App propia en producción',
    tagline: 'Presupuesto por sobres para el hogar, en Android y en el navegador.',
    description:
      'Sobre-IO reparte el dinero de una casa en sobres antes de gastarlo: cada euro tiene dónde está y para qué es. Se comparte con la pareja o con quien vivas, importa el CSV del banco y aparta el dinero de los recibos antes de que lleguen. Es gratis, sin anuncios ni rastreadores. La he diseñado y construido de punta a punta: app, base de datos, web y servidor.',
    role: 'Diseño, desarrollo, pruebas y operación',
    stack: ['Kotlin Multiplatform', 'Compose Multiplatform', 'Supabase', 'PostgreSQL', 'pgTAP', 'Astro'],
    points: [
      'Una sola base de código Kotlin para Android, iOS y la web (WebAssembly).',
      'Todas las reglas del dinero viven en PostgreSQL: seguridad por filas (RLS), funciones y tareas con pg_cron.',
      'Base de datos probada con pgTAP, más pruebas de concurrencia, de la API HTTP y una auditoría de privilegios en CI.',
      'Migraciones inmutables y registro de más de 60 decisiones de diseño documentadas.',
      'Web estática con documentos legales, preguntas frecuentes y la app web servida desde el mismo dominio.',
    ],
    url: 'https://sobreio.entramaes.com/',
    urlLabel: 'sobreio.entramaes.com',
    year: '2026',
  },
  {
    slug: 'infraestructura',
    name: 'Infraestructura propia',
    kind: 'Servidor y operación',
    tagline: 'Un VPS que despliega, se vigila y se actualiza solo.',
    description:
      'Todo lo que publico corre en un VPS que monto y opero yo, descrito entero en un repositorio: el servidor solo clona ese repo y las aplicaciones llegan como imágenes de contenedor. Cada push a main se prueba, se construye y se despliega sin tocar el servidor a mano.',
    role: 'Diseño, automatización y operación',
    stack: ['Docker', 'Caddy', 'GitHub Actions', 'Ansible', 'Grafana', 'Prometheus', 'Loki', 'Tailscale'],
    points: [
      'Servidor aprovisionado con Ansible: Docker, cortafuegos, actualizaciones automáticas y Tailscale.',
      'Caddy como proxy inverso con HTTPS automático y cabeceras de seguridad comunes a todos los sitios.',
      'Despliegue continuo: GitHub Actions verifica, publica la imagen en GHCR y la levanta por SSH, con vuelta atrás por versión.',
      'Observabilidad con Prometheus, Loki, Grafana y sondas externas, con alertas por correo.',
      'Copias de seguridad nocturnas de las bases de datos y servicios privados accesibles solo por la VPN.',
    ],
    year: '2026',
  },
  {
    slug: 'entramaes',
    name: 'Entramaes',
    kind: 'Estudio de desarrollo web',
    tagline: 'Webs y aplicaciones a medida para freelancers y pequeños negocios.',
    description:
      'Mi estudio de desarrollo web. Su web es un sitio estático, sin base de datos ni JavaScript en el navegador, pensado para cargar al instante y para que lo entiendan tanto los buscadores como los asistentes de IA.',
    role: 'Diseño y desarrollo',
    stack: ['Astro', 'TypeScript', 'JSON-LD', 'Caddy'],
    points: [
      'Sitio estático de unos 8 kB por página, sin cookies ni rastreadores.',
      'Datos estructurados enlazados (negocio, servicios, precios, preguntas frecuentes y artículos).',
      'llms.txt y robots.txt abiertos a los rastreadores de IA para aparecer en sus respuestas.',
      'Comprobación automática de SEO en CI antes de cada despliegue.',
    ],
    url: 'https://entramaes.com/',
    urlLabel: 'entramaes.com',
    year: '2026',
  },
];

export interface SkillGroup {
  name: string;
  items: string[];
}

export const skills: SkillGroup[] = [
  { name: 'Frontend', items: ['TypeScript', 'React', 'Next.js', 'Astro', 'Tailwind CSS'] },
  { name: 'Móvil', items: ['Kotlin', 'Compose Multiplatform'] },
  { name: 'Backend', items: ['Node.js', 'NestJS', 'Express'] },
  { name: 'Datos', items: ['PostgreSQL', 'Supabase', 'MongoDB'] },
  { name: 'Calidad', items: ['Pruebas manuales', 'Playwright', 'Vitest', 'Jest', 'pgTAP'] },
  { name: 'Infraestructura', items: ['Docker', 'Linux', 'Caddy', 'GitHub Actions', 'Ansible', 'Grafana', 'Prometheus'] },
  { name: 'IA aplicada', items: ['Claude Code', 'MCP', 'Revisión de código generado', 'Diseño de instrucciones y contexto'] },
  { name: 'Herramientas', items: ['Git', 'Figma'] },
];

export const learning = ['Automatización de pruebas con Playwright', 'Go', 'Svelte'];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
