import type { NextConfig } from "next";

// Exportación estática: `next build` deja el sitio entero en out/, que sirve Caddy en un contenedor del VPS
// (Dockerfile, Caddyfile). Sin servidor Node en producción.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
