FROM node:24.24.0-alpine3.24 AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM caddy:2.11.9-alpine
COPY Caddyfile /etc/caddy/Caddyfile
COPY --from=build /app/dist /srv
# Caddy's local admin endpoint answers whatever the site address is.
HEALTHCHECK CMD wget -qO /dev/null http://127.0.0.1:2019/config/ || exit 1
