# Stage 1: Builder
FROM node:22-alpine AS builder
WORKDIR /app
COPY app.js .

# Stage 2: Minimal Production Runtime
FROM node:22-alpine AS runner
WORKDIR /app

# Create a non-root user for security
RUN addgroup -S appgroup && adduser -S appuser -G appgroup

# Copy only the application artifact from builder stage
COPY --from=builder /app/app.js ./app.js

# Switch to non-root user
USER appuser

EXPOSE 3003

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://127.0.0.1:3003/health || exit 1

CMD ["node", "app.js"]
