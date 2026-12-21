import { Module, Global } from '@nestjs/common';
import { dirname, join } from 'path';
import { PrismaService } from './prisma.service';
import { AdminPrismaService } from './admin-prisma.service';
import { fieldEncryptionExtension } from 'prisma-field-encryption-prisma7';
import { jsonEncryptionExtension } from 'db-unlistedstock';

const ticketingSchemaPath = join(
  dirname(require.resolve('db-ticketing')),
  '..',
  'prisma',
  'schema.prisma',
);
const unlistedStockSchemaPath = join(
  dirname(require.resolve('db-unlistedstock')),
  '..',
  'prisma',
  'schema.prisma',
);

/* The Global decorator makes the PrismaModule available to be injected
 across the entire application without needing to import it in every module. */
@Global()
@Module({
  providers: [
    {
      provide: PrismaService,
      useFactory: () => {
        const client = new PrismaService();
        const extended = client.$extends(
          fieldEncryptionExtension({
            encryptionKey: process.env.PRISMA_FIELD_ENCRYPTION_KEY,
            schemaPath: ticketingSchemaPath,
          }),
        );
        
        return new Proxy(extended, {
          get: (target, prop) => {
            if (prop === 'onModuleInit') return client.onModuleInit.bind(client);
            if (prop === 'onModuleDestroy') return client.onModuleDestroy.bind(client);
            return Reflect.get(target, prop);
          },
        });
      },
    },
    {
      provide: AdminPrismaService,
      useFactory: () => {
        const client = new AdminPrismaService();
        const extended = client
          .$extends(
            fieldEncryptionExtension({
              encryptionKey: process.env.PRISMA_FIELD_ENCRYPTION_KEY,
              schemaPath: unlistedStockSchemaPath,
            }),
          )
          .$extends(jsonEncryptionExtension());
        
        return new Proxy(extended, {
          get: (target, prop) => {
            if (prop === 'onModuleInit') return client.onModuleInit.bind(client);
            if (prop === 'onModuleDestroy') return client.onModuleDestroy.bind(client);
            return Reflect.get(target, prop);
          },
        });
      },
    },
  ],
  exports: [PrismaService, AdminPrismaService],
})
export class PrismaModule {}
