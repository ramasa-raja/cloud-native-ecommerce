FROM node:20-alpine

WORKDIR /app
COPY app.js .

EXPOSE 3003
HEALTHCHECK --interval=5s --timeout=3s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://127.0.0.1:3003/health || exit 1

CMD ["node", "app.js"]
