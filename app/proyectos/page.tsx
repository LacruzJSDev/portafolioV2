import type { Metadata } from "next";
import { ServiceCard, FeaturedService } from "@/components/ServiceCard";
import { projects } from "@/data/profile";

export const metadata: Metadata = {
  title: "Proyectos",
  description:
    "Proyectos de Juan Carlos Lacruz en producción: Sobre-IO (Kotlin Multiplatform y Supabase), su propia infraestructura en un VPS y la web estática de Entramaes. Con su arquitectura y sus decisiones.",
  alternates: { canonical: "/proyectos/" },
};

export default function ProjectsPage() {
  const [featured, ...rest] = projects;
  return (
    <>
      <header className="weave border-b border-edge">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <p className="font-mono text-sm text-muted">
            <span className="text-accent">$</span> ls /proyectos
          </p>
          <h1 className="mt-4 text-5xl font-bold leading-tight sm:text-6xl">Servicios en producción</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
            Cada proyecto es un sistema completo: producto, base de datos, pruebas, despliegue y vigilancia. Dentro de
            cada uno está su arquitectura y el porqué de las decisiones importantes.
          </p>
        </div>
      </header>
      <div className="mx-auto grid max-w-6xl gap-5 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-2">
        <div className="lg:col-span-2">
          <FeaturedService project={featured} />
        </div>
        {rest.map((p) => (
          <ServiceCard key={p.slug} project={p} />
        ))}
      </div>
    </>
  );
}
