/**
 * Seeds the minimum data needed to use the app locally:
 *   - one SUPER_ADMIN: admin@local.test / LocalDev123!
 *   - five sample stocks
 *
 * Idempotent: re-running resets the admin password and leaves existing stocks
 * untouched (matched by CIN).
 *
 * Run: pnpm --filter db-unlistedstock seed:dev
 */
import 'dotenv/config';
import * as bcrypt from 'bcrypt';
import { PrismaClient } from './index';

const prisma = new PrismaClient();

const ADMIN_EMAIL = 'admin@local.test';
const ADMIN_PASSWORD = 'LocalDev123!';

const STOCKS = [
  {
    name: 'Reliance Industries Ltd',
    cin: 'L17110MH1973PLC019786',
    isin: 'INE002A01018',
    slug: 'reliance-industries',
    price: 1425,
    tags: ['Energy', 'Large Cap'],
  },
  {
    name: 'Tata Consultancy Services Ltd',
    cin: 'L22210MH1995PLC084781',
    isin: 'INE467B01029',
    slug: 'tata-consultancy-services',
    price: 3890,
    tags: ['IT Services', 'Large Cap'],
  },
  {
    name: 'Infosys Ltd',
    cin: 'L85110KA1981PLC013115',
    isin: 'INE009A01021',
    slug: 'infosys',
    price: 1540,
    tags: ['IT Services', 'Large Cap'],
  },
  {
    name: 'HDFC Bank Ltd',
    cin: 'L65920MH1994PLC080618',
    isin: 'INE040A01034',
    slug: 'hdfc-bank',
    price: 1685,
    tags: ['Banking', 'Large Cap'],
  },
  {
    name: 'Wipro Ltd',
    cin: 'L32102KA1945PLC020800',
    isin: 'INE075A01022',
    slug: 'wipro',
    price: 512,
    tags: ['IT Services', 'Large Cap'],
  },
];

async function main() {
  const passwordHash = await bcrypt.hash(ADMIN_PASSWORD, 10);

  const admin = await prisma.admin.upsert({
    where: { email: ADMIN_EMAIL },
    update: { passwordHash, role: 'SUPER_ADMIN', isActive: true },
    create: {
      email: ADMIN_EMAIL,
      fullName: 'Local Dev Admin',
      passwordHash,
      role: 'SUPER_ADMIN',
      permissions: [],
      isActive: true,
    },
  });

  for (const stock of STOCKS) {
    const existing = await prisma.stock.findUnique({ where: { cin: stock.cin } });
    if (existing) continue;
    await prisma.stock.create({
      data: {
        name: stock.name,
        cin: stock.cin,
        isin: stock.isin,
        slug: stock.slug,
        price: stock.price,
        tags: stock.tags,
        createdById: admin.id,
      },
    });
  }

  console.log(`Seed complete.`);
  console.log(`  Admin:  ${ADMIN_EMAIL} / ${ADMIN_PASSWORD}`);
  console.log(`  Stocks: ${STOCKS.length} sample stocks available`);
}

main()
  .catch((error) => {
    console.error('Dev seed failed:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
