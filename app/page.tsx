import Link from "next/link";
import { ServiceCard, FeaturedService } from "@/components/ServiceCard";
import { SectionHead } from "@/components/SectionHead";
import { CopyCurl } from "@/components/CopyCurl";
import { site, apiBase } from "@/lib/site";
import { profile, projects, deploys, dependencies, dependencyGroups } from "@/data/profile";

const uptimeYears = new Date().getFullYear() - profile.since;

const deployBadge = {
  work: { label: "producción", className: "border-ok/50 text-ok" },
  education: { label: "formación", className: "border-edge-strong text-muted" },
  wip: { label: "canary", className: "border-warn/50 text-warn" },
} as const;

const metrics = [
  { k: "uptime", v: `${uptimeYears}+ años`, d: "en producción" },
  { k: "rol actual", v: "QA", d: "en Lãberit" },
  { k: "servicios", v: String(projects.length), d: "proyectos en producción" },
  { k: "región", v: "vlc-es", d: "también en remoto" },
];

export default function Home() {
  const [featured, ...rest] = projects;
  const sample = {
    _meta: { api: "lacruz-portfolio", version: "v1" },
    data: { name: profile.name, role: profile.role, location: profile.location, availability: profile.availability },
  };
  const sampleLines = JSON.stringify(sample, null, 2).split("\n");

  return (
    <>
      {/* ── Hero ──────────────────────────────────────────────────────────────────── */}
      <section aria-label="Presentación" className="weave border-b border-edge">
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 pt-16 pb-12 sm:px-8 sm:pt-24 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div className="rise-in">
            <p className="font-mono text-sm text-muted">
              <span className="text-accent">$</span> whoami
            </p>
            <h1 className="mt-4 text-5xl font-bold leading-[1.02] sm:text-7xl">
              Juan Carlos
              <br />
              Lacruz
              <span className="caret" aria-hidden />
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
              <strong className="font-semibold text-foreground">{profile.role}</strong> en Valencia. Dos años
              construyendo un CRM en producción, ahora en QA, y un producto propio llevado{" "}
              <em className="font-display text-accent">de la tabla de PostgreSQL al servidor</em>.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href={`mailto:${site.email}`} className="btn btn-primary">
                Contactar
              </a>
              <Link href="/proyectos" className="btn">
                Ver proyectos
              </Link>
              <a href={site.linkedin} rel="me noopener" className="btn">
                LinkedIn ↗
              </a>
              <a href={site.github} rel="me noopener" className="btn">
                GitHub ↗
              </a>
            </div>
          </div>
          <figure className="rise-in relative w-full max-w-[300px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/img/juan-carlos.webp"
              alt={`${profile.name}, ${profile.role}`}
              width={560}
              height={747}
              className="aspect-[3/4] w-full rounded-lg border border-edge object-cover shadow-xl"
              fetchPriority="high"
            />
            <figcaption className="absolute -bottom-4 left-4 flex items-center gap-2 rounded-md border border-edge bg-surface px-3 py-2 font-mono text-xs shadow-lg sm:-left-6">
              <span className="status-dot" aria-hidden />
              <span className="text-muted">estado:</span> <span className="text-ok">operativo</span>
            </figcaption>
          </figure>
        </div>

        <div className="mx-auto max-w-6xl px-5 pt-6 pb-16 sm:px-8">
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-edge bg-edge sm:grid-cols-4">
            {metrics.map((m) => (
              <div key={m.k} className="bg-surface p-5">
                <dt className="font-mono text-[11px] uppercase tracking-widest text-faint">{m.k}</dt>
                <dd className="mt-1 font-display text-2xl font-bold text-accent">{m.v}</dd>
                <dd className="text-sm text-muted">{m.d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <div className="mx-auto flex max-w-6xl flex-col gap-24 px-5 py-20 sm:gap-32 sm:px-8 sm:py-28">
        {/* ── Servicios (proyectos) ──────────────────────────────────────────────── */}
        <section aria-labelledby="servicios" className="grid gap-10">
          <SectionHead id="servicios" idx="01" label="servicios en producción" title="Lo que construyo y mantengo">
            Cada proyecto es un sistema completo: producto, datos, pruebas, despliegue y vigilancia.
          </SectionHead>
          <div className="grid gap-5 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
            <FeaturedService project={featured} />
            <div className="grid gap-5">
              {rest.map((p) => (
                <ServiceCard key={p.slug} project={p} />
              ))}
            </div>
          </div>
        </section>

        {/* ── Historial de deploys (experiencia) ────────────────────────────────── */}
        <section aria-labelledby="deploys" className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHead id="deploys" idx="02" label="historial de deploys" title="Experiencia y formación">
              Mi carrera como un changelog: cada versión, lo que entró en producción.
            </SectionHead>
          </div>
          <ol className="border-l-2 border-edge">
            {deploys.map((d) => {
              const badge = deployBadge[d.kind];
              return (
                <li key={d.version} className="relative pb-12 pl-8 last:pb-0">
                  <span
                    className={`absolute -left-[7px] top-1.5 h-3 w-3 rounded-full ring-4 ring-background ${d.kind === "wip" ? "bg-warn" : "bg-accent"}`}
                    aria-hidden
                  />
                  <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                    <span className="font-semibold text-accent">{d.version}</span>
                    <span className="text-faint">{d.period}</span>
                    <span className={`rounded-full border px-2 py-0.5 text-[10px] ${badge.className}`}>{badge.label}</span>
                  </div>
                  <h3 className="mt-2 text-2xl font-bold">
                    {d.title}
                    {d.org && <span className="font-normal text-muted"> · {d.org}</span>}
                  </h3>
                  <p className="mt-1 text-muted">{d.summary}</p>
                  <ul className="mt-3 space-y-1.5 text-[0.95rem] leading-relaxed text-muted">
                    {d.changes.map((c) => (
                      <li key={c} className="flex gap-2">
                        <span className="select-none font-mono text-accent" aria-hidden>
                          +
                        </span>
                        {c}
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ol>
        </section>

        {/* ── Dependencias (stack) ──────────────────────────────────────────────── */}
        <section aria-labelledby="stack" className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
<div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHead id="stack" idx="03" label="dependencies" title="Mi stack, como lo pienso">
            Un manifiesto de dependencias. Las versiones son uso real, no números de marketing: dónde lo he usado y
            durante cuánto tiempo.
          </SectionHead>
          </div>
          <div className="terminal">
            <div className="terminal-bar">
              <i /> <i /> <i /> <span>lacruz/package.json</span>
            </div>
            <div className="p-5 sm:p-6">
              <p className="t-muted">{"{"}</p>
              {dependencyGroups.map((group, gi) => {
                const deps = dependencies.filter((d) => d.group === group);
                return (
                  <div key={group} className="pl-4">
                    <p className="t-muted pt-1">
                      &quot;{group}&quot;: {"{"}
                    </p>
                    <dl>
                      {deps.map((d, i) => (
                        <div key={d.name} className="flex flex-wrap pl-4">
                          <dt className="t-accent">&quot;{d.name}&quot;</dt>
                          <dd>
                            <span className="t-muted">: </span>&quot;{d.version}&quot;
                            {i < deps.length - 1 ? <span className="t-muted">,</span> : null}
                            {d.status === "learning" && <span className="t-ok ml-2 text-[11px]">{"// en curso"}</span>}
                          </dd>
                        </div>
                      ))}
                    </dl>
                    <p className="t-muted">
                      {"}"}
                      {gi < dependencyGroups.length - 1 ? "," : ""}
                    </p>
                  </div>
                );
              })}
              <p className="t-muted">{"}"}</p>
            </div>
          </div>
        </section>

        {/* ── Runbook (principios) ──────────────────────────────────────────────── */}
        <section aria-labelledby="runbook" className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <div>
            <SectionHead id="runbook" idx="04" label="runbook personal" title="Cómo trabajo">
              Las reglas que sigo, con o sin IA delante.
            </SectionHead>
            <dl className="mt-8 max-w-xs divide-y divide-edge border-y border-edge text-sm">
              {profile.languages.map((l) => (
                <div key={l.name} className="flex justify-between py-2">
                  <dt>{l.name}</dt>
                  <dd className="font-mono text-xs text-muted">{l.level}</dd>
                </div>
              ))}
            </dl>
          </div>
          <ul className="grid content-start gap-5 sm:grid-cols-2">
            {profile.principles.map((p, i) => (
              <li key={p} className="card rounded-lg p-6 leading-relaxed text-muted">
                <span className="mb-3 block font-mono text-xs text-accent">regla_{String(i + 1).padStart(2, "0")}</span>
                {p}
              </li>
            ))}
          </ul>
        </section>

        {/* ── API pública ───────────────────────────────────────────────────────── */}
        <section aria-labelledby="api" className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <div>
            <SectionHead id="api" idx="05" label="api pública" title="Un CV al que puedes hacer curl">
              Este portafolio no solo habla de APIs: <strong className="text-foreground">es una</strong>. Todo lo que
              ves aquí se sirve también como JSON, desde la misma fuente de datos.
            </SectionHead>
            <p className="mt-6 text-sm">
              <Link href="/api" className="font-mono text-accent hover:underline">
                → documentación de la API
              </Link>
            </p>
          </div>
          <div className="terminal self-start">
            <div className="terminal-bar">
              <i /> <i /> <i /> <span>zsh</span>
            </div>
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-6">
              <code className="whitespace-nowrap">
                <span className="t-accent">$</span> curl {site.url.replace("https://", "")}
                {apiBase}/profile
              </code>
              <CopyCurl command={`curl ${site.url}${apiBase}/profile`} />
            </div>
            <pre className="overflow-x-auto px-5 py-4 sm:px-6">
              {sampleLines.slice(0, -2).join("\n")}
              {",\n    "}
              <span className="t-muted">{"// …resumen, principios, idiomas y contacto"}</span>
              {"\n  }\n}"}
            </pre>
          </div>
        </section>
      </div>
    </>
  );
}
