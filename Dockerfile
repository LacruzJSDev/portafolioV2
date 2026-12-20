# Portafolio: exportación estática de Next.js servida por Caddy como usuario sin privilegios en el 8080. Delante va
# el Caddy compartido de entramaes-infra (TLS y cabeceras comunes). Se publica en ghcr.io/lacruzjsdev/portafolio.

FROM node:24-bookworm-slim AS build
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM caddy:2-alpine
RUN adduser -D -u 10001 -h /nonexistent -s /sbin/nologin web
ENV XDG_DATA_HOME=/tmp/caddy-data XDG_CONFIG_HOME=/tmp/caddy-config
COPY Caddyfile /etc/caddy/Caddyfile
COPY --from=build /app/out /srv
USER web
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
    CMD wget -qO- http://localhost:8080/ >/dev/null || exit 1
