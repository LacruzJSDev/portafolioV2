/**
 * Fuente única de verdad del portafolio.
 * Estos datos alimentan el HTML, el JSON-LD, /llms.txt y la API pública (/api/v1/*).
 */

export type ServiceStatus = "production" | "stable" | "beta";

export interface Layer {
  /** Nombre corto de la capa ("cliente", "datos", "proxy"...). */
  name: string;
  /** Qué hay en esa capa. */
  detail: string;
}

export interface Decision {
  title: string;
  why: string;
}

export interface Project {
  slug: string;
  service: string; // nombre estilo "servicio en producción"
  name: string;
  tagline: string;
  description: string;
  role: string;
  stack: string[];
  status: ServiceStatus;
  year: string;
  highlights: string[];
  /** La arquitectura como una pila de capas, de arriba (usuario) a abajo (máquina). */
  architecture: Layer[];
  /** Decisiones de diseño con su porqué: lo que no se ve en una lista de tecnologías. */
  decisions: Decision[];
  image?: { light: string; dark: string; alt: string; width: number; height: number };
  repo?: string;
  url?: string;
}

export interface Deploy {
  version: string;
  period: string;
  title: string;
  org?: string;
  kind: "work" | "education" | "wip";
  summary: string;
  changes: string[];
}

export type DependencyGroup = "frontend" | "móvil" | "backend" | "datos" | "calidad" | "infra" | "ia";

export interface Dependency {
  name: string;
  version: string; // "experiencia" expresada como versión
  status: "stable" | "learning";
  group: DependencyGroup;
}

export const profile = {
  name: "Juan Carlos Lacruz Lacruz",
  role: "Desarrollador Full Stack y QA",
  location: "Valencia, España",
  availability: "QA en Lãberit",
  since: 2024, // primer deploy profesional
  summary:
    "Dos años construyendo y manteniendo un CRM en producción (NestJS, React/Next.js, PostgreSQL y MongoDB) y, desde noviembre de 2026, QA en Lãberit. Fuera del trabajo construyo Sobre-IO, una app de presupuesto por sobres para Android y web, y opero el servidor donde vive. Trabajo a diario con IA: sé dirigirla, reconocer cuándo se inventa algo y comprobar lo que produce antes de darlo por bueno.",
  principles: [
    "Probar es parte de construir, no un trámite del final: unitarias, de base de datos y de extremo a extremo.",
    "Código mantenible: componentes reutilizables, esquemas pensados para crecer y decisiones escritas con su porqué.",
    "Saber qué pasa en producción: logs, métricas y alertas antes de que un usuario note nada.",
    "IA para ir más rápido, verificando siempre lo que produce: contexto preciso, revisión del resultado y pruebas que lo confirman.",
  ],
  languages: [
    { name: "Castellano", level: "nativo" },
    { name: "Valenciano", level: "alto" },
    { name: "Alemán", level: "alto" },
    { name: "Inglés", level: "medio" },
  ],
} as const;

export const projects: Project[] = [
  {
    slug: "sobre-io",
    service: "svc-sobreio",
    name: "Sobre-IO",
    tagline: "Presupuesto por sobres para el hogar, en Android y en el navegador.",
    description:
      "Sobre-IO reparte el dinero de una casa en sobres antes de gastarlo: cada euro tiene dónde está y para qué es. Se comparte con la pareja o con quien vivas, importa el CSV del banco y aparta el dinero de los recibos antes de que lleguen. Gratis, sin anuncios ni rastreadores. La he diseñado y construido de punta a punta: app, base de datos, web y servidor.",
    role: "Producto, diseño, desarrollo, pruebas y operación",
    stack: ["Kotlin Multiplatform", "Compose Multiplatform", "Supabase", "PostgreSQL", "pgTAP", "Astro"],
    status: "production",
    year: "2026",
    highlights: [
      "Una sola base de código Kotlin para Android y la web (WebAssembly).",
      "Las reglas del dinero viven en PostgreSQL: seguridad por filas (RLS), funciones y tareas programadas con pg_cron.",
      "Base de datos probada con pgTAP, con pruebas de concurrencia, de la API HTTP y una auditoría de privilegios en CI.",
      "Supabase autoalojado en mi propio servidor: las migraciones se despliegan solas al pasar la CI y hay copias cifradas cada noche.",
      "Migraciones inmutables y decisiones de diseño documentadas una a una.",
      "Web estática con documentación legal, preguntas frecuentes y la app web servidas desde el mismo dominio.",
    ],
    architecture: [
      { name: "cliente", detail: "App Compose Multiplatform: Android nativo y web en WebAssembly, un solo código" },
      { name: "web", detail: "Astro estático + la app web, servidos por Caddy en mi VPS" },
      { name: "api", detail: "Supabase autoalojado en mi VPS: autenticación y API REST generada sobre el esquema" },
      { name: "datos", detail: "PostgreSQL con RLS, funciones SQL y pg_cron; probado con pgTAP" },
    ],
    decisions: [
      {
        title: "La lógica del dinero, en la base de datos",
        why: "Si dos personas mueven el mismo sobre a la vez, la regla tiene que cumplirse aunque falle un cliente. Con funciones SQL y RLS decide solo la base de datos, y todas las apps heredan las mismas garantías.",
      },
      {
        title: "Kotlin Multiplatform en lugar de dos apps",
        why: "Una sola persona no puede mantener bien dos bases de código. Compartir lógica e interfaz entre Android y web reduce a la mitad los sitios donde puede haber un error.",
      },
      {
        title: "Probar la base de datos como el código",
        why: "Una política RLS mal escrita no da error: enseña datos de otra casa. pgTAP comprueba permisos, políticas y funciones en cada cambio, que es la única forma de detectarlo.",
      },
    ],
    image: {
      light: "/img/sobreio-claro.webp",
      dark: "/img/sobreio-oscuro.webp",
      alt: "Pantalla de sobres de Sobre-IO con el dinero de la casa repartido por categorías",
      width: 840,
      height: 1867,
    },
    url: "https://sobreio.entramaes.com/",
  },
  {
    slug: "infraestructura",
    service: "svc-infra",
    name: "Infraestructura propia",
    tagline: "Un VPS que despliega, se vigila y avisa solo. Aquí vive este portafolio.",
    description:
      "Todo lo que publico corre en un VPS que monto y opero yo, descrito entero en un repositorio: el servidor solo clona ese repo y las aplicaciones llegan como imágenes de contenedor. Cada push a main se verifica, se construye y se despliega sin tocar el servidor a mano, y si algo cae me llega una alerta antes de que lo note nadie.",
    role: "Diseño, automatización y operación",
    stack: ["Docker", "Caddy", "GitHub Actions", "Ansible", "Prometheus", "Grafana", "Loki", "Tailscale"],
    status: "production",
    year: "2026",
    highlights: [
      "Servidor aprovisionado con Ansible: Docker, cortafuegos, actualizaciones automáticas y Tailscale.",
      "Caddy como proxy inverso con HTTPS automático y cabeceras de seguridad comunes a todos los sitios.",
      "Despliegue continuo: GitHub Actions verifica, publica la imagen en GHCR y la levanta por SSH, con vuelta atrás por versión.",
      "Observabilidad con Prometheus, Loki, Grafana y sondas externas, con alertas por correo.",
      "Copias de seguridad nocturnas de las bases de datos; los paneles de administración, solo por VPN.",
    ],
    architecture: [
      { name: "ci/cd", detail: "GitHub Actions: verifica, construye la imagen, la publica en GHCR y despliega por SSH" },
      { name: "proxy", detail: "Caddy: HTTPS automático, cabeceras de seguridad y logs estructurados" },
      { name: "apps", detail: "Un contenedor por aplicación, en una red Docker compartida" },
      { name: "datos", detail: "PostgreSQL compartido, un rol por aplicación y copia nocturna" },
      { name: "observabilidad", detail: "Prometheus, sondas externas, Loki y Grafana, con alertas por correo" },
      { name: "acceso", detail: "Tailscale: los paneles internos no están expuestos a internet" },
    ],
    decisions: [
      {
        title: "El servidor no compila nada",
        why: "Construir en CI y desplegar imágenes etiquetadas por commit hace cada versión reproducible: volver atrás es cambiar una etiqueta.",
      },
      {
        title: "Todo el servidor en un repositorio",
        why: "Si el VPS desaparece, se reconstruye con Ansible y un git clone. No hay configuración hecha a mano que solo exista en una máquina.",
      },
      {
        title: "Medir desde fuera, no solo desde dentro",
        why: "Un contenedor puede estar sano y la web caída por DNS o por un certificado. Las sondas comprueban lo que ve el usuario.",
      },
    ],
  },
  {
    slug: "entramaes",
    service: "svc-entramaes",
    name: "Entramaes",
    tagline: "Mi estudio de desarrollo web para freelancers y pequeños negocios.",
    description:
      "La web de mi estudio, rehecha como sitio estático: sin base de datos, sin cookies y sin JavaScript en el navegador. Pensada para cargar al instante y para que la entiendan tanto los buscadores como los asistentes de IA.",
    role: "Diseño, contenido y desarrollo",
    stack: ["Astro", "TypeScript", "JSON-LD", "Caddy"],
    status: "production",
    year: "2026",
    highlights: [
      "Sitio estático sin cookies ni rastreadores, con una política de seguridad que no permite ningún script.",
      "Datos estructurados enlazados: negocio, servicios, precios, preguntas frecuentes y artículos.",
      "llms.txt y robots.txt abiertos a los rastreadores de IA para aparecer en sus respuestas.",
      "Comprobación automática de SEO en CI: si falla, no se publica.",
      "Migración desde la versión anterior con redirecciones 301 para no perder posicionamiento.",
    ],
    architecture: [
      { name: "contenido", detail: "Datos tipados en TypeScript y artículos en Markdown" },
      { name: "build", detail: "Astro genera HTML, sitemap, RSS, llms.txt y JSON-LD; un script valida el SEO" },
      { name: "servicio", detail: "Imagen con Caddy: CSP estricta, caché y redirecciones de las URLs antiguas" },
    ],
    decisions: [
      {
        title: "Estático en lugar de aplicación",
        why: "Una web de servicios no necesita servidor. Sin base de datos ni JavaScript no hay nada que se caiga, que actualizar o que atacar.",
      },
      {
        title: "Escribir para buscadores y para IA",
        why: "Cada vez más gente pregunta a un asistente antes de buscar. Los datos estructurados y llms.txt ayudan a que la respuesta sea correcta.",
      },
    ],
    url: "https://entramaes.com/",
  },
];

export const deploys: Deploy[] = [
  {
    version: "v3.0",
    period: "nov 2026 — actualidad",
    title: "QA",
    org: "Lãberit",
    kind: "work",
    summary: "Pruebas manuales de aplicaciones de cliente.",
    changes: ["Siguiente paso: automatizar los casos de prueba con Playwright."],
  },
  {
    version: "v2.x",
    period: "2024 — 2026",
    title: "Desarrollador Web Full Stack",
    org: "Scais CRM",
    kind: "work",
    summary: "CRM en producción: API REST con NestJS y aplicación React/Next.js, en equipo Scrum.",
    changes: [
      "Nuevas funcionalidades y mantenimiento sobre la API REST en NestJS y la aplicación React/Next.js.",
      "Diseño de nuevas tablas en PostgreSQL y colecciones en MongoDB para ampliar funcionalidades y mejorar el rendimiento.",
      "Tests con Vitest y Jest en entornos dockerizados para desplegar con estabilidad.",
      "Unificación y refactorización de componentes para reutilizar más y duplicar menos.",
      "Interfaces a partir de diseños en Figma con Tailwind CSS.",
    ],
  },
  {
    version: "v1.5",
    period: "2025 — actualidad",
    title: "Grado Superior en Desarrollo de Aplicaciones Multiplataforma",
    org: "A distancia",
    kind: "education",
    summary: "Formación reglada en paralelo al trabajo.",
    changes: ["Bases de datos (PostgreSQL), programación en Java, Git y entornos de desarrollo, lenguajes de marcas."],
  },
  {
    version: "v1.0",
    period: "2024",
    title: "Bootcamp de Desarrollo Web Full Stack",
    org: "The Bridge / EDEM",
    kind: "education",
    summary: "El deploy inicial: de cero al stack MERN.",
    changes: ["React, Express, Node.js, JavaScript y TypeScript."],
  },
  {
    version: "next (canary)",
    period: "en desarrollo",
    title: "Ramas abiertas",
    kind: "wip",
    summary: "Lo que aún no está en producción.",
    changes: ["Automatización de pruebas de extremo a extremo con Playwright."],
  },
];

export const dependencies: Dependency[] = [
  { name: "typescript", version: "2+ años · producción", status: "stable", group: "frontend" },
  { name: "react", version: "2+ años · producción", status: "stable", group: "frontend" },
  { name: "next", version: "2+ años · producción", status: "stable", group: "frontend" },
  { name: "tailwindcss", version: "2+ años · producción", status: "stable", group: "frontend" },
  { name: "astro", version: "webs propias", status: "stable", group: "frontend" },
  { name: "kotlin", version: "Sobre-IO", status: "stable", group: "móvil" },
  { name: "compose-multiplatform", version: "Sobre-IO", status: "stable", group: "móvil" },
  { name: "node", version: "2+ años · producción", status: "stable", group: "backend" },
  { name: "nestjs", version: "2+ años · producción", status: "stable", group: "backend" },
  { name: "express", version: "proyectos propios", status: "stable", group: "backend" },
  { name: "postgresql", version: "2+ años · producción", status: "stable", group: "datos" },
  { name: "mongodb", version: "2+ años · producción", status: "stable", group: "datos" },
  { name: "supabase", version: "Sobre-IO", status: "stable", group: "datos" },
  { name: "pruebas-manuales", version: "Lãberit · día a día", status: "stable", group: "calidad" },
  { name: "vitest", version: "2+ años · producción", status: "stable", group: "calidad" },
  { name: "jest", version: "2+ años · producción", status: "stable", group: "calidad" },
  { name: "pgtap", version: "Sobre-IO", status: "stable", group: "calidad" },
  { name: "playwright", version: "0.x · automatizando", status: "learning", group: "calidad" },
  { name: "docker", version: "2+ años · producción", status: "stable", group: "infra" },
  { name: "caddy", version: "VPS propio", status: "stable", group: "infra" },
  { name: "github-actions", version: "CI/CD propio", status: "stable", group: "infra" },
  { name: "ansible", version: "VPS propio", status: "stable", group: "infra" },
  { name: "prometheus", version: "VPS propio", status: "stable", group: "infra" },
  { name: "grafana", version: "VPS propio", status: "stable", group: "infra" },
  { name: "claude-code", version: "flujo diario", status: "stable", group: "ia" },
  { name: "mcp", version: "flujo diario", status: "stable", group: "ia" },
  { name: "revisar-lo-generado", version: "siempre", status: "stable", group: "ia" },
];

export const dependencyGroups: DependencyGroup[] = ["frontend", "móvil", "backend", "datos", "calidad", "infra", "ia"];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
