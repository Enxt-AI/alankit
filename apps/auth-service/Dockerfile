# Multi-stage Dockerfile for auth-service in the monorepo
# This Dockerfile uses pnpm workspaces with Turborepo orchestration
# Builder stage handles dependency installation, Prisma generation, and builds
# Production stage creates a minimal runtime image with only necessary files

# Builder stage: Installs dependencies, generates Prisma clients, builds packages and service
FROM node:22-alpine AS builder

# Set working directory for the entire build process
WORKDIR /app

# Copy root-level workspace configuration files first for better layer caching
# These files define the monorepo structure and dependencies
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml turbo.json ./

# Install pnpm globally to manage workspace dependencies
# Using pnpm 12.x matching the repo's packageManager (pnpm@12.30.1)
# Persistent pnpm store (BuildKit cache mount) shared by install and deploy across builds
ENV npm_config_store_dir=/pnpm/store
RUN --mount=type=cache,id=npm-cache,target=/root/.npm npm install -g pnpm@12.30.1

# Copy only the package manifests required for auth-service build context
# This minimizes the build context size and improves build performance
# auth-service depends on: db-unlistedstock (Prisma), redis-service, email-service, cookie-crypto
COPY packages/db-unlistedstock/package.json packages/db-unlistedstock/
COPY packages/redis-service/package.json packages/redis-service/
COPY packages/email-service/package.json packages/email-service/
COPY packages/cookie-crypto/package.json packages/cookie-crypto/
COPY packages/logger/package.json packages/logger/
COPY apps/auth-service/package.json apps/auth-service/
COPY packages/typescript-config/package.json packages/typescript-config/

# Install all dependencies including dev dependencies for building
# --frozen-lockfile ensures reproducible builds using exact versions from lockfile
RUN --mount=type=cache,id=pnpm-store,target=/pnpm/store pnpm install --frozen-lockfile

# Copy source only after installing dependencies to preserve the install cache.
COPY packages/db-unlistedstock/ packages/db-unlistedstock/
COPY packages/redis-service/ packages/redis-service/
COPY packages/email-service/ packages/email-service/
COPY packages/cookie-crypto/ packages/cookie-crypto/
COPY packages/logger/ packages/logger/
COPY apps/auth-service/ apps/auth-service/
COPY packages/typescript-config/ packages/typescript-config/

# Build argument for Prisma client generation (required at build time).
# prisma generate does not connect to the database, so a dummy local URL is fine here.
# The real DATABASE_URL is injected at runtime via env_file / Actions secret.
ARG DATABASE_URL=postgresql://build:build@localhost:5432/build?schema=public
ENV DATABASE_URL=$DATABASE_URL

# Generate Prisma client for db-unlistedstock package
# This must happen before building the package or any dependent services
# The client is generated to custom output path: ../generated/prisma
RUN cd packages/db-unlistedstock && pnpm run generate

# Build shared packages in dependency order
# db-unlistedstock must be built first as it contains the Prisma client
RUN cd packages/db-unlistedstock && pnpm run build

# redis-service is a TypeScript utility package used by auth-service
RUN cd packages/redis-service && pnpm run build

# email-service provides email notification capabilities via Resend
RUN cd packages/email-service && pnpm run build

# cookie-crypto provides AES-256-GCM encryption/decryption for cookie values
RUN cd packages/cookie-crypto && pnpm run build

# logger provides the shared structured pino logger used by auth-service
RUN cd packages/logger && pnpm run build

# Build the auth-service NestJS application
# This compiles TypeScript to JavaScript in the dist/ directory
RUN cd apps/auth-service && pnpm run build

# Use pnpm deploy to create an isolated deployment directory
# --filter=auth-service targets only the auth-service workspace
# --prod includes only production dependencies, excluding dev dependencies
# This resolves workspace:* protocol dependencies to actual file paths
# Output is placed in /app/deploy for the production stage to copy
RUN --mount=type=cache,id=pnpm-store,target=/pnpm/store pnpm deploy --filter=auth-service --prod /app/deploy

# Copy generated Prisma client to the deployed package
# pnpm deploy doesn't include generated files, so we copy them manually.
# pnpm 12 virtual-store layout: db-unlistedstock@file++++app+packages+db-unlistedstock
# dist/index.js requires ../generated/prisma, so copy generated/ into the package dir.
RUN cp -r /app/packages/db-unlistedstock/generated /app/deploy/node_modules/.pnpm/db-unlistedstock@file++++app+packages+db-unlistedstock/node_modules/db-unlistedstock/generated

# Production stage: Creates minimal runtime image
FROM node:22-alpine AS production

# Install dumb-init for proper signal handling in containers
# Handles PID 1 responsibilities: signal forwarding and zombie process reaping
RUN --mount=type=cache,id=apk-cache,target=/etc/apk/cache,sharing=locked apk add --update-cache dumb-init

# Set production environment to disable debug features and optimize performance
ENV NODE_ENV=production

# Create non-root user for security best practices
# Group ID 1001, User ID 1001 to avoid conflicts with host system
RUN addgroup -g 1001 -S nodejs && adduser -S nestjs -u 1001

# Set working directory for the application
WORKDIR /app

# Copy the deployed application from builder stage
# --chown ensures files are owned by the non-root user
# Only production dependencies and built code are included
COPY --from=builder --chown=nestjs:nodejs /app/deploy /app

# Switch to non-root user for security
USER nestjs

# Expose the port that auth-service listens on
EXPOSE 3002

# Use dumb-init as entrypoint to handle signals properly
ENTRYPOINT ["dumb-init", "--"]

# Start the NestJS application
# dist/main.js is the compiled entry point
CMD ["node", "dist/main.js"]
