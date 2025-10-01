FROM node:20-alpine AS builder
WORKDIR /app
COPY apps/worker ./apps/worker
WORKDIR /app/apps/worker
RUN yarn install --non-interactive && yarn build

FROM node:20-alpine
WORKDIR /app
COPY --from=builder /app/apps/worker .
CMD ["node","dist/index.js"]
