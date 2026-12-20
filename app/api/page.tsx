import type { Metadata } from "next";
import { CopyCurl } from "@/components/CopyCurl";
import { site, apiBase } from "@/lib/site";

export const metadata: Metadata = {
  title: "API pública",
  description:
    "Documentación de la API REST pública del portafolio de Juan Carlos Lacruz: perfil, experiencia, proyectos y stack en JSON, sin autenticación.",
  alternates: { canonical: "/api/" },
};

const endpoints = [
  { path: `${apiBase}`, name: "Índice", desc: "Punto de entrada: lista todos los endpoints disponibles." },
  { path: `${apiBase}/profile`, name: "Perfil", desc: "Quién soy: rol, ubicación, resumen, principios de trabajo, idiomas y contacto." },
  { path: `${apiBase}/experience`, name: "Experiencia", desc: "Historial profesional y formación, en formato changelog de deploys." },
  { path: `${apiBase}/projects`, name: "Proyectos", desc: "Proyectos en producción con su stack, arquitectura y decisiones de diseño." },
  { path: `${apiBase}/stack`, name: "Stack", desc: "Tecnologías que uso, agrupadas y con dónde las he usado de verdad." },
];

export default function ApiDocsPage() {
  return (
    <>
      <header className="weave border-b border-edge">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <p className="font-mono text-sm text-muted">
            <span className="text-accent">$</span> man lacruz-api
          </p>
          <h1 className="mt-4 text-5xl font-bold leading-tight sm:text-6xl">
            Un CV al que puedes hacer <em className="text-accent">curl</em>
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
            Todo el contenido de este portafolio se sirve también como API REST pública, versionada y con CORS abierto.
            Sin autenticación, solo <code className="font-mono text-base text-foreground">GET</code>. La misma fuente de
            datos tipada genera el HTML que estás leyendo y estos endpoints.
          </p>
        </div>
      </header>

      <div className="mx-auto flex max-w-6xl flex-col gap-20 px-5 py-16 sm:px-8 sm:py-20">
        <section className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <h2 className="section-label">
            <span className="idx">GET</span> endpoints
          </h2>
          <ul className="grid gap-4">
            {endpoints.map((e) => {
              const cmd = `curl ${site.url}${e.path}`;
              return (
                <li key={e.path} className="card rounded-lg p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="font-mono text-sm">
                      <span className="mr-3 rounded bg-ok/15 px-2 py-0.5 text-xs font-semibold text-ok">GET</span>
                      <a href={e.path} className="hover:text-accent">
                        {e.path}
                      </a>
                    </h3>
                    <span className="terminal !shadow-none">
                      <CopyCurl command={cmd} />
                    </span>
                  </div>
                  <p className="mt-3 text-muted">
                    <strong className="font-semibold text-foreground">{e.name}.</strong> {e.desc}
                  </p>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <h2 className="section-label">
            <span className="idx">?</span> por qué existe
          </h2>
          <p className="max-w-2xl text-lg leading-relaxed text-muted">
            Porque he pasado dos años construyendo y manteniendo APIs REST, y me pareció más honesto demostrarlo que
            enumerarlo. Se genera al compilar como ficheros estáticos: no hay servidor que mantener ni nada que se caiga.
            Si la integras en algo curioso,{" "}
            <a href={`mailto:${site.email}`} className="text-accent underline underline-offset-4">
              escríbeme
            </a>
            .
          </p>
        </section>
      </div>
    </>
  );
}
