import Link from "next/link";
import type { Project } from "@/data/profile";

export const statusLabel: Record<Project["status"], { text: string; className: string }> = {
  production: { text: "en producción", className: "text-ok" },
  stable: { text: "estable", className: "text-muted" },
  beta: { text: "beta", className: "text-warn" },
};

/** Pie de la tarjeta: la ficha (toda la tarjeta enlaza a ella) y, si el proyecto tiene web, un enlace directo por encima. */
function CardLinks({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 font-mono text-xs text-accent">
      <span>
        cat {project.slug}/README <span aria-hidden>→</span>
      </span>
      {project.url && (
        <a href={project.url} rel="noopener" className="relative z-10 py-1 underline underline-offset-4 hover:no-underline">
          {new URL(project.url).host} <span aria-hidden>↗</span>
        </a>
      )}
    </div>
  );
}

export function ServiceCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  const status = statusLabel[project.status];
  return (
    <article
      className={`card card-link group relative flex flex-col gap-3 rounded-lg p-6 ${featured ? "sm:p-8" : ""}`}
    >
      <div className="flex items-center justify-between font-mono text-xs">
        <span className="text-faint">{project.service}</span>
        <span className={`flex items-center gap-1.5 ${status.className}`}>
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-current" aria-hidden />
          {status.text}
        </span>
      </div>
      <h3 className={`font-bold leading-snug ${featured ? "text-3xl" : "text-2xl"}`}>
        <Link href={`/proyectos/${project.slug}`} className="after:absolute after:inset-0 group-hover:text-accent">
          {project.name}
        </Link>
      </h3>
      <p className="leading-relaxed text-muted">{project.tagline}</p>
      {featured && (
        <ul className="mt-1 space-y-1.5 text-sm text-muted">
          {project.highlights.slice(0, 3).map((h) => (
            <li key={h} className="flex gap-2">
              <span className="select-none font-mono text-accent" aria-hidden>+</span>
              {h}
            </li>
          ))}
        </ul>
      )}
      <ul className="mt-auto flex flex-wrap gap-1.5 pt-3">
        {project.stack.map((tech) => (
          <li key={tech} className="rounded-full border border-edge px-2.5 py-0.5 font-mono text-[11px] text-muted">
            {tech}
          </li>
        ))}
      </ul>
      <CardLinks project={project} />
    </article>
  );
}

/** El proyecto principal: más grande, con sus puntos fuertes y una captura (clara u oscura según el sistema). */
export function FeaturedService({ project }: { project: Project }) {
  const status = statusLabel[project.status];
  return (
    <article className="card card-link group relative grid overflow-hidden rounded-lg sm:grid-cols-[minmax(0,1fr)_230px]">
      <div className="flex flex-col gap-3 p-6 sm:p-8">
        <div className="flex items-center justify-between font-mono text-xs">
          <span className="text-faint">{project.service}</span>
          <span className={`flex items-center gap-1.5 ${status.className}`}>
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-current" aria-hidden />
            {status.text}
          </span>
        </div>
        <p className="mt-2 font-mono text-[11px] uppercase tracking-widest text-accent">Proyecto principal</p>
        <h3 className="text-4xl font-bold leading-tight">
          <Link href={`/proyectos/${project.slug}`} className="after:absolute after:inset-0 group-hover:text-accent">
            {project.name}
          </Link>
        </h3>
        <p className="text-lg leading-relaxed text-muted">{project.tagline}</p>
        <ul className="mt-1 space-y-2 text-[0.95rem] leading-relaxed text-muted">
          {project.highlights.slice(0, 3).map((h) => (
            <li key={h} className="flex gap-2">
              <span className="select-none font-mono text-accent" aria-hidden>
                +
              </span>
              {h}
            </li>
          ))}
        </ul>
        <ul className="mt-auto flex flex-wrap gap-1.5 pt-4">
          {project.stack.map((tech) => (
            <li key={tech} className="rounded-full border border-edge px-2.5 py-0.5 font-mono text-[11px] text-muted">
              {tech}
            </li>
          ))}
        </ul>
        <CardLinks project={project} />
      </div>
      {project.image && <PhoneShot image={project.image} className="hidden sm:block" />}
    </article>
  );
}

/** Captura de móvil que asoma desde arriba y se corta en el borde inferior de la tarjeta. */
export function PhoneShot({ image, className = "" }: { image: NonNullable<Project["image"]>; className?: string }) {
  const img = "h-auto w-full rounded-[1.6rem] border-[6px] border-[#1e1b17] shadow-2xl";
  return (
    <div className={`relative min-h-[320px] overflow-hidden bg-surface-2 ${className}`}>
      <div className="absolute inset-x-6 top-10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={image.light} alt={image.alt} width={image.width} height={image.height} loading="lazy" className={`only-light ${img}`} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={image.dark} alt="" aria-hidden width={image.width} height={image.height} loading="lazy" className={`only-dark ${img}`} />
      </div>
    </div>
  );
}
