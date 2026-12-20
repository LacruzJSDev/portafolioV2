import { site, apiBase } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-edge bg-surface-2/60">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="section-label">¿Hablamos?</p>
            <a
              href={`mailto:${site.email}`}
              className="mt-3 inline-block font-display text-2xl font-bold underline decoration-accent decoration-2 underline-offset-[6px] hover:text-accent sm:text-3xl"
            >
              {site.email}
            </a>
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            <li>
              <a href={site.github} rel="me noopener" className="hover:text-accent">GitHub ↗</a>
            </li>
            <li>
              <a href={site.linkedin} rel="me noopener" className="hover:text-accent">LinkedIn ↗</a>
            </li>
            <li>
              <a href={site.studio} rel="me noopener" className="hover:text-accent">Entramaes ↗</a>
            </li>
          </ul>
        </div>
        <p className="mt-10 border-t border-edge pt-6 font-mono text-[11px] leading-relaxed text-faint">
          © {new Date().getFullYear()} {site.author} · Valencia · Servido desde mi propio servidor, sin rastreadores ·
          Este sitio expone su propia API:{" "}
          <a href={`${apiBase}/profile`} className="text-muted hover:text-accent">
            {apiBase}/profile
          </a>
        </p>
      </div>
    </footer>
  );
}
