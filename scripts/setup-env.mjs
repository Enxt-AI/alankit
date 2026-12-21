// Creates each app's .env from its checked-in .env.example.
// Existing .env files are never overwritten.
import { copyFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(fileURLToPath(new URL('.', import.meta.url)), '..');
const APPS = [
  'auth-service',
  'stocks-service',
  'payments-service',
  'ticketing-service',
  'alankit',
  'panels',
  'rm-distributors',
];

let created = 0;
for (const app of APPS) {
  const dir = join(root, 'apps', app);
  const target = join(dir, '.env');
  const source = join(dir, '.env.example');

  if (!existsSync(source)) {
    console.warn(`  ! apps/${app}/.env.example is missing, skipping`);
    continue;
  }
  if (existsSync(target)) {
    console.log(`  = apps/${app}/.env (exists, left untouched)`);
    continue;
  }
  copyFileSync(source, target);
  created += 1;
  console.log(`  + apps/${app}/.env`);
}

console.log(created === 0 ? '\nAll .env files already exist.' : `\nCreated ${created} .env file(s).`);
