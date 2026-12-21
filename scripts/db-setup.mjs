// Prepares the local Postgres databases used by the backend services:
// generates Prisma clients, pushes both schemas (creating the databases if
// needed) and seeds the minimum data required to log in locally.
//
// Requires `pnpm setup:env` (or matching .env files) and a reachable Postgres,
// e.g. `docker compose -f docker-compose.dev.yml up -d postgres`.
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(fileURLToPath(new URL('.', import.meta.url)), '..');

function readEnv(app) {
  const file = join(root, 'apps', app, '.env');
  const values = {};
  if (!existsSync(file)) return values;
  for (const line of readFileSync(file, 'utf8').split(/\r?\n/)) {
    const match = /^\s*([A-Z0-9_]+)\s*=\s*(.*)$/.exec(line);
    if (match) values[match[1]] = match[2].trim().replace(/^"|"$/g, '');
  }
  return values;
}

const authEnv = readEnv('auth-service');
const ticketingEnv = readEnv('ticketing-service');

const databaseUrl =
  authEnv.DATABASE_URL || 'postgresql://postgres:postgres@127.0.0.1:5432/alankit?schema=public';
const ticketingUrl =
  ticketingEnv.TICKETING_DATABASE_URL ||
  ticketingEnv.DATABASE_URL ||
  'postgresql://postgres:postgres@127.0.0.1:5432/ticketing?schema=public';

function run(label, args, env) {
  console.log(`\n> ${label}`);
  const result = spawnSync('pnpm', args, {
    cwd: root,
    stdio: 'inherit',
    shell: true,
    env: { ...process.env, ...env },
  });
  if (result.status !== 0) {
    console.error(`\n✗ ${label} failed (exit ${result.status ?? 'unknown'}).`);
    process.exit(result.status ?? 1);
  }
}

run('Generating Prisma clients', ['db:generate'], {});
run(
  'Pushing db-unlistedstock schema into alankit',
  ['--filter', 'db-unlistedstock', 'exec', 'prisma', 'db', 'push'],
  { DATABASE_URL: databaseUrl },
);
run(
  'Pushing db-ticketing schema into ticketing',
  ['--filter', 'db-ticketing', 'exec', 'prisma', 'db', 'push'],
  { DATABASE_URL: databaseUrl, TICKETING_DATABASE_URL: ticketingUrl },
);
run('Seeding dev admin and sample stocks', ['--filter', 'db-unlistedstock', 'run', 'seed:dev'], {
  DATABASE_URL: databaseUrl,
});

console.log('\nLocal databases are ready.');
