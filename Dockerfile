FROM node:22-alpine

RUN addgroup -S appgroup && adduser -S appuser -G appgroup

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

RUN npm run build

USER appuser

CMD ["node", "--enable-source-maps", "dist/server.mjs"]
