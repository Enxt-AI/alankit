import { PrismaClient as GeneratedPrismaClient, Prisma } from '../generated/prisma';
import { PrismaPg } from '@prisma/adapter-pg';

type ClientOptions = Omit<Prisma.PrismaClientOptions, 'adapter'> & {
  connectionString?: string;
};

export class PrismaClient extends GeneratedPrismaClient {
  constructor(options: ClientOptions = {}) {
    const {
      connectionString = process.env.TICKETING_DATABASE_URL ||
        process.env.DATABASE_URL,
      ...rest
    } = options;
    if (!connectionString) {
      throw new Error('TICKETING_DATABASE_URL or DATABASE_URL is required');
    }
    super({
      ...rest,
      adapter: new PrismaPg({ connectionString, connectionTimeoutMillis: 5000 }),
    });
  }
}
