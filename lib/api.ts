import { site } from "@/lib/site";

/**
 * Respuesta JSON de la API pública. Se genera al compilar como fichero estático; las cabeceras (tipo JSON, CORS
 * abierto, caché) las pone el Caddyfile, que es quien sirve los ficheros.
 */
export function apiResponse(data: unknown) {
  return Response.json({
    _meta: {
      api: "lacruz-portfolio",
      version: "v1",
      source: site.url,
      contact: site.email,
      docs: `${site.url}/api/`,
    },
    data,
  });
}
