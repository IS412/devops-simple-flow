FROM node:20-alpine

WORKDIR /usr/src/app

COPY package*.json ./
RUN npm ci --only=production || npm install --only=production

COPY server.js ./

USER node
EXPOSE 3000

HEALTHCHECK --interval=15s --timeout=3s \
  CMD wget -qO- http://127.0.0.1:3000/health || exit 1

CMD ["node", "server.js"]
