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
