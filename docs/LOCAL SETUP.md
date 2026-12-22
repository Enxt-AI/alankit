Quick start for a fresh clone
pnpm docker:dev     # start local infra
pnpm setup:env      # create .env files from .env.example
pnpm db:setup       # push schemas + seed admin + stocks
pnpm dev            # start all services

Test credentials (local development only, no SMS/email credits)
Channel	Phone / Email	OTP
Phone	0123456789	        123456
Email	test@example.com	123456

On the server:
docker compose --env-file .env.staging -f docker-compose.staging.yml pull
docker compose --env-file .env.staging -f docker-compose.staging.yml up --build -d
