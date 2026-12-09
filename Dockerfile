FROM node:24.11.1-alpine3.21 AS build

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY index.html vite.config.js ./
COPY public/ public/
COPY src/ src/
RUN npm run build

FROM nginxinc/nginx-unprivileged:1.28.0-alpine3.21

ARG APP_VERSION=dev
LABEL org.opencontainers.image.title="Incidents Labo Frontend" \
      org.opencontainers.image.version="${APP_VERSION}" \
      org.opencontainers.image.description="Frontend React de suivi des incidents"

USER 101
COPY --from=build /app/dist/ /usr/share/nginx/html/

EXPOSE 8080

CMD ["nginx", "-g", "daemon off;"]
