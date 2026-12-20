import Link from "next/link";
import { site } from "@/lib/site";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-edge bg-background/90 backdrop-blur">
      <div className="mx-auto flex min-h-16 max-w-6xl items-center gap-4 px-5 sm:px-8">
        <Link href="/" className="group flex items-baseline gap-2">
          <span className="whitespace-nowrap font-display text-lg font-bold tracking-tight group-hover:text-accent sm:text-xl">
            Juan Carlos Lacruz
          </span>
        </Link>
        <span className="hidden items-center gap-2 font-mono text-[11px] text-faint lg:flex">
          <span className="status-dot" aria-hidden />
          lacruz@producción · vlc-es
        </span>
        <nav aria-label="Principal" className="ml-auto flex items-center gap-5 text-sm">
          <Link href="/#deploys" className="hidden text-muted hover:text-accent sm:inline">
            Experiencia
          </Link>
          <Link href="/proyectos" className="text-muted hover:text-accent">
            Proyectos
          </Link>
          <Link href="/api" className="hidden font-mono text-[13px] text-muted hover:text-accent sm:inline">
            /api
          </Link>
          <a href={`mailto:${site.email}`} className="btn btn-primary hidden !min-h-9 !px-4 !text-sm md:inline-flex">
            Contactar
          </a>
          <span className="hidden items-center gap-1 lg:flex" title="Paleta de comandos">
            <kbd>⌘</kbd>
            <kbd>K</kbd>
          </span>
        </nav>
      </div>
    </header>
  );
}
