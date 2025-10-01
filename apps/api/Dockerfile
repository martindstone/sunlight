FROM node:20-alpine AS builder
WORKDIR /app
COPY apps/api ./apps/api
WORKDIR /app/apps/api
RUN yarn install --non-interactive && yarn build

FROM node:20-alpine
WORKDIR /app
COPY --from=builder /app/apps/api .
ENV NODE_ENV=production
EXPOSE 8080
CMD ["node","dist/index.js"]
