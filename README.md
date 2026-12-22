# Alankit (Unlisted stocks) - Local Development

Monorepo with NestJS backend services and Next.js frontends.

## Services & Ports

| Service                  | Type     | Port |
| ------------------------ | -------- | ---- |
| auth-service             | Backend  | 3002 |
| stocks-service           | Backend  | 3003 |
| payments-service         | Backend  | 3004 |
| storage-service          | Backend  | 3005 |
| ticketing-service        | Backend  | 3001 |
| alankit                  | Frontend | 3000 |
| panels                   | Frontend | 4000 |
| rm-distributors          | Frontend | 8000 |
| nginx (optional gateway) | Proxy    | 80   |

## Prerequisites

- Node.js >= 18
- pnpm 9 (`npm i -g pnpm@9`)
- Docker (for local Postgres, Redis, MinIO)

## Environment Setup

No env files are committed. Checked-in examples (`apps/*/.env.example`) hold local-dev defaults pointing at the Dockerised Postgres (`127.0.0.1:5432`) and Redis (`127.0.0.1:6379`), plus dev-only encryption keys. Copy them with:

```bash
pnpm setup:env
```

Existing `.env` files are left untouched. `.env.staging` is the only file that references remote Neon/Upstash.

## Install

```bash
pnpm install
```

## Quick Start

```bash
pnpm docker:dev   # postgres, redis, minio, redis-insight, nginx gateway (:8080)
pnpm setup:env    # create apps/*/.env from apps/*/.env.example
pnpm db:setup     # push both Prisma schemas into local Postgres + seed dev data
pnpm dev          # start all frontends and backend services
```

`pnpm db:setup` seeds one admin for the panels app and five sample stocks:

- Email: `admin@local.test`
- Password: `LocalDev123!`

## Run Backend Services

All at once with `pnpm dev`, or in separate terminals:

```bash
cd apps/auth-service && pnpm run start:dev
cd apps/payments-service && pnpm run start:dev
cd apps/stocks-service && pnpm run start:dev
cd apps/ticketing-service && pnpm run start:dev
```

## Run Frontends

```bash
cd apps/alankit && pnpm run dev
cd apps/panels && pnpm run dev
cd apps/rm-distributors && pnpm run dev
```

## Local Infrastructure

`docker compose -f docker-compose.dev.yml up -d` (or `pnpm docker:dev`) starts everything local:

- Postgres `:5432` (`alankit` and `ticketing` databases)
- Redis `:6379`
- MinIO `:9000` / console `:9001`
- RedisInsight `http://localhost:5540`
- Nginx gateway `http://localhost:8080`

## Notes

- Frontends call backend services directly using `NEXT_PUBLIC_*_SERVICE_URL`.
- Backend services expose APIs under `/api`.
- CORS is configured for `localhost:3000`, `localhost:4000`, and `localhost:8000`.
- `storage-service` is slated for removal later; MinIO is still used for file storage.

## Deploying images to the whitelisted server (GHCR)

Images are built and pushed to GitHub Container Registry by
`.github/workflows/publish-images.yml` on pushes to `main` (or manually via
**Actions → Publish GHCR images → Run workflow**).

Published images (private by default):

- `ghcr.io/enxt-ai/alankit-auth-service`
- `ghcr.io/enxt-ai/alankit-stocks-service` (also used by `esign-worker`)
- `ghcr.io/enxt-ai/alankit-ticketing-service`
- `ghcr.io/enxt-ai/alankit-payments-service`
- `ghcr.io/enxt-ai/alankit-web`

On the server:

```bash
# 1. Authenticate to GHCR (PAT with read:packages; skip if packages are public)
echo "$GHCR_PAT" | docker login ghcr.io -u <github-user> --password-stdin

# 2. Ensure the external network exists (docker-compose.staging.yml expects it)
docker network inspect alankit-staging >/dev/null 2>&1 || docker network create alankit-staging

# 3. Create the runtime env file from the template and fill in real values
cp .env.staging.example .env.staging
chmod 600 .env.staging

# 4. Pull and start (IMAGE_TAG defaults to `staging`; pin a sha-<sha> for reproducibility)
docker compose --env-file .env.staging -f docker-compose.staging.yml pull
docker compose --env-file .env.staging -f docker-compose.staging.yml up -d
```

Redis is part of the staging stack: the `redis` service in
`docker-compose.staging.yml` runs `redis:7-alpine` with AOF persistence
(`redis-staging-data` volume), password auth and `maxmemory-policy noeviction`
(required for BullMQ locks), exposed only on `staging-network`. Generate a
password and set both variables in `.env.staging`:

```bash
# REDIS_PASSWORD must match the password embedded in REDIS_URL
REDIS_PASSWORD=<strong-random-value>
REDIS_URL=redis://:<same-password>@redis:6379
REDIS_TLS=false
```

Optional: set `COMPOSE_FILE=docker-compose.staging.yml` and
`COMPOSE_ENV_FILES=.env.staging` to avoid repeating the flags on every
`docker compose` command.

`docker-compose.staging.yml` no longer builds locally — it only pulls the
published images. Run it with `--env-file .env.staging` if you want compose to
interpolate the port/flag variables in the file:

```bash
docker compose --env-file .env.staging -f docker-compose.staging.yml up -d
```

Email note: `NODE_ENV=production` disables the local-dev test-address bypass, so
all addresses hit Netcore. If Netcore rejects a send, the OTP endpoint now
returns an error instead of a false success, and the provider response is logged
by the auth-service container.
