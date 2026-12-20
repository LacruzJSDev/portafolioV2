import Link from "next/link";

export default function NotFound() {
  return (
    <div className="weave">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
        <p className="font-mono text-sm text-warn">⚠ incidencia #404</p>
        <h1 className="mt-4 text-5xl font-bold sm:text-6xl">Recurso no encontrado</h1>
        <div className="terminal mt-10 max-w-xl p-5 sm:p-6">
          <p>
            <span className="t-muted">estado:</span> <span className="t-accent">404 Not Found</span>
          </p>
          <p>
            <span className="t-muted">causa probable:</span> enlace antiguo o errata en la URL
          </p>
          <p>
            <span className="t-muted">impacto:</span> ninguno, el resto del sistema sigue operativo
          </p>
          <p>
            <span className="t-muted">resolución:</span>{" "}
            <Link href="/" className="t-ok hover:underline">
              volver al inicio →
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
