import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/data/profile";
import { site, personId } from "@/lib/site";
import { statusLabel, PhoneShot } from "@/components/ServiceCard";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.name,
    description: `${project.tagline} ${project.role}: ${site.author}. Hecho con ${project.stack.join(", ")}.`,
    alternates: { canonical: `/proyectos/${project.slug}/` },
    openGraph: {
      title: `${project.name} · ${site.shortName}`,
      description: project.tagline,
      type: "article",
      url: `/proyectos/${project.slug}/`,
    },
  };
}

function Label({ idx, children }: { idx: string; children: React.ReactNode }) {
  return (
    <h2 className="section-label">
      <span className="idx">{idx}</span> {children}
    </h2>
  );
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const status = statusLabel[project.status];
  const pageUrl = `${site.url}/proyectos/${project.slug}/`;
  const others = projects.filter((p) => p.slug !== project.slug);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": project.slug === "sobre-io" ? "SoftwareApplication" : "CreativeWork",
      name: project.name,
      description: project.description,
      creator: { "@id": personId },
      url: project.url ?? pageUrl,
      dateCreated: project.year,
      keywords: project.stack.join(", "),
      ...(project.slug === "sobre-io"
        ? {
            applicationCategory: "FinanceApplication",
            operatingSystem: "Android, Web",
            offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
          }
        : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: `${site.url}/` },
        { "@type": "ListItem", position: 2, name: "Proyectos", item: `${site.url}/proyectos/` },
        { "@type": "ListItem", position: 3, name: project.name, item: pageUrl },
      ],
    },
  ];

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header className="weave border-b border-edge">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[minmax(0,1fr)_260px]">
          <div>
            <nav aria-label="Miga de pan" className="font-mono text-xs text-faint">
              <Link href="/" className="hover:text-accent">~</Link>
              <span className="mx-1">/</span>
              <Link href="/proyectos" className="hover:text-accent">proyectos</Link>
              <span className="mx-1">/</span>
              <span className="text-muted">{project.slug}</span>
            </nav>
            <div className="mt-8 flex flex-wrap items-center gap-4 font-mono text-xs">
              <span className="text-faint">{project.service}</span>
              <span className={`flex items-center gap-1.5 ${status.className}`}>
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-current" aria-hidden />
                {status.text}
              </span>
              <span className="text-faint">deploy inicial: {project.year}</span>
            </div>
            <h1 className="mt-4 text-5xl font-bold leading-tight sm:text-6xl">{project.name}</h1>
            <p className="mt-4 max-w-2xl text-xl leading-relaxed text-muted">{project.tagline}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {project.url && (
                <a href={project.url} rel="noopener" className="btn btn-primary">
                  Ver en producción ↗
                </a>
              )}
              {project.repo && (
                <a href={project.repo} rel="noopener" className="btn">
                  Código en GitHub ↗
                </a>
              )}
            </div>
          </div>
          {project.image && (
            <PhoneShot image={project.image} className="hidden rounded-lg border border-edge lg:block lg:min-h-[380px]" />
          )}
        </div>
      </header>

      <div className="mx-auto flex max-w-6xl flex-col gap-20 px-5 py-16 sm:px-8 sm:py-24">
        <section className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <div>
            <Label idx="01">qué es</Label>
            <p className="mt-4 font-mono text-xs text-faint">rol: {project.role.toLowerCase()}</p>
          </div>
          <p className="max-w-2xl text-lg leading-relaxed">{project.description}</p>
        </section>

        <section className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <div>
            <Label idx="02">arquitectura</Label>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              Las capas del sistema, de lo que toca el usuario a lo que guarda los datos.
            </p>
          </div>
          <div className="terminal">
            <div className="terminal-bar">
              <i /> <i /> <i /> <span>{project.slug} · stack</span>
            </div>
            <ol className="p-5 sm:p-6">
              {project.architecture.map((layer, i) => (
                <li key={layer.name} className="grid gap-x-4 sm:grid-cols-[9rem_minmax(0,1fr)]">
                  <span className="t-accent">
                    {i === 0 ? "┌" : i === project.architecture.length - 1 ? "└" : "├"}─ {layer.name}
                  </span>
                  <span className="pb-3 pl-5 sm:pl-0">{layer.detail}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <Label idx="03">características</Label>
          <ul className="grid gap-3">
            {project.highlights.map((h) => (
              <li key={h} className="flex gap-3 leading-relaxed text-muted">
                <span className="select-none font-mono text-accent" aria-hidden>
                  ✓
                </span>
                {h}
              </li>
            ))}
          </ul>
        </section>

        <section className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <div>
            <Label idx="04">decisiones</Label>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              Lo que no se ve en una lista de tecnologías: por qué está hecho así.
            </p>
          </div>
          <ol className="grid gap-5">
            {project.decisions.map((d, i) => (
              <li key={d.title} className="card rounded-lg p-6">
                <p className="font-mono text-xs text-accent">adr_{String(i + 1).padStart(3, "0")}</p>
                <h3 className="mt-2 text-xl font-bold">{d.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{d.why}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <Label idx="05">stack</Label>
          <ul className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <li key={tech} className="rounded-full border border-edge bg-surface px-3 py-1 font-mono text-xs text-muted">
                {tech}
              </li>
            ))}
          </ul>
        </section>

        <nav aria-label="Más proyectos" className="grid gap-8 border-t border-edge pt-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <p className="section-label">más servicios</p>
          <ul className="grid gap-4 sm:grid-cols-2">
            {others.map((p) => (
              <li key={p.slug}>
                <Link href={`/proyectos/${p.slug}`} className="card card-link block rounded-lg p-5">
                  <span className="font-mono text-xs text-faint">{p.service}</span>
                  <span className="mt-1 block font-display text-xl font-bold">{p.name}</span>
                  <span className="mt-1 block text-sm text-muted">{p.tagline}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </article>
  );
}
