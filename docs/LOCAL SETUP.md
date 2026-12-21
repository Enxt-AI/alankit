Quick start for a fresh clone
pnpm docker:dev     # start local infra
pnpm setup:env      # create .env files from .env.example
pnpm db:setup       # push schemas + seed admin + stocks
pnpm dev            # start all services