# Stage 1: install dependencies and build the app
FROM oven/bun:1 AS build
WORKDIR /app

# copy these first, so the install step is cached until dependencies change
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

COPY . .
RUN bun run build

# Stage 2: only the build output, for a small final image
FROM oven/bun:1-slim
WORKDIR /app

COPY --from=build /app/.output ./.output

EXPOSE 3000
CMD ["bun", ".output/server/index.mjs"]
