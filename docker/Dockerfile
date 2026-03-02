FROM node:22-slim AS build

WORKDIR /app

# Install build dependencies
RUN apt-get update && apt-get install --no-install-recommends -y \
  python3 \
  make \
  g++ \
  && apt-get clean && rm -rf /var/lib/apt/lists/*

# Copy package files and install dependencies (cache layer)
COPY package.json package-lock.json* pnpm-lock.yaml* ./
# Fallback to npm install if package-lock.json is not present
RUN if [ -f package-lock.json ]; then npm ci || npm install; else npm install; fi

# Copy the full project and build
COPY . .
RUN npm run build

FROM node:22-alpine

WORKDIR /app

# Install `serve` globally (small and safe here)
RUN npm install -g serve

# Copy the built files from previous stage
COPY --from=build /app/dist ./dist

EXPOSE 5173

# Start the static server with SPA fallback
CMD ["serve", "-s", "dist", "-l", "5173"]
