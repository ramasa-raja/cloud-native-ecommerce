# Stage 1: Builder / Asset Prep
FROM alpine:3.20 AS builder
WORKDIR /app
COPY index.html .

# Stage 2: Unprivileged Non-Root Nginx Runtime
FROM nginxinc/nginx-unprivileged:alpine AS runner
USER root
RUN apk update && apk upgrade --no-cache
USER nginx
COPY --from=builder /app/index.html /usr/share/nginx/html/index.html
EXPOSE 8080
