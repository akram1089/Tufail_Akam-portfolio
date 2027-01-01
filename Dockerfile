# syntax=docker/dockerfile:1

FROM node:22-alpine AS builder
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npm run build && npm run verify

FROM nginx:1.27-alpine AS runtime

LABEL org.opencontainers.image.title="Tufail Akram Portfolio" \
      org.opencontainers.image.description="Prerendered static portfolio of Tufail Akram — Senior Backend & AI Engineer" \
      org.opencontainers.image.source="https://github.com/akram1089/Tufail_Akam-portfolio" \
      org.opencontainers.image.url="https://tufailakram-portfolio.netlify.app"

COPY deploy/security-headers.inc /etc/nginx/security-headers.inc
COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1/healthz >/dev/null || exit 1
