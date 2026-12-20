/** Cabecera de sección: índice de log + eyebrow de Entramaes, titular en Playfair y entradilla opcional. */
export function SectionHead({
  id,
  idx,
  label,
  title,
  children,
}: {
  id: string;
  idx: string;
  label: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="max-w-md">
      <p className="section-label">
        <span className="idx">{idx}</span> {label}
      </p>
      <h2 id={id} className="mt-4 scroll-mt-28 text-3xl font-bold leading-tight sm:text-4xl">
        {title}
      </h2>
      {children && <p className="mt-4 leading-relaxed text-muted">{children}</p>}
    </div>
  );
}
