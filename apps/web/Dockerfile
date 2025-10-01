# Build from the repo root so we don't bring in monorepo workspaces into this stage
FROM node:20-alpine AS builder
WORKDIR /app
# Only copy the web app to avoid yarn workspaces behavior from root
COPY apps/web ./apps/web
WORKDIR /app/apps/web
RUN yarn install --non-interactive && yarn build

FROM node:20-alpine AS runner
WORKDIR /app
COPY --from=builder /app/apps/web .
ENV NODE_ENV=production
EXPOSE 3000
CMD ["yarn", "start"]
