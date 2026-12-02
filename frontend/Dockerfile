# ── Etapa 1: build del frontend con Vite ─────────────────────
FROM node:22-alpine AS build
WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

# URL del API y datos de contacto se inyectan en build (Vite los integra en
# el bundle). Se pasan con --build-arg al construir (ver README).
ARG VITE_API_URL=""
ARG VITE_WHATSAPP=""
ARG VITE_EMAIL=""
ARG VITE_LINKEDIN=""
ENV VITE_API_URL=$VITE_API_URL
ENV VITE_WHATSAPP=$VITE_WHATSAPP
ENV VITE_EMAIL=$VITE_EMAIL
ENV VITE_LINKEDIN=$VITE_LINKEDIN

RUN npm run build

# ── Etapa 2: servir estáticos con Nginx (listo para Cloud Run) ──
FROM nginx:1.27-alpine
ENV PORT=8080
ENV NGINX_ENVSUBST_FILTER="^PORT$"

COPY nginx/default.conf.template /etc/nginx/templates/default.conf.template
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 8080
