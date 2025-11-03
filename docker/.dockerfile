ARG NODE_VERSION=24.10.0

# Base stage
FROM node:${NODE_VERSION}-slim as base
ARG PORT=3000
WORKDIR /src

# Build stage
FROM base as build
COPY --link package.json package-lock.json .
RUN npm ci
RUN npm run build

# Production stage
FROM base as production
ENV HOST=0.0.0.0
ENV PORT=${PORT}
COPY --from=build /src/.output /src/.output
EXPOSE ${PORT}
CMD ["node", ".output/server/index.mjs"]
