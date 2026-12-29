import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client.js';

// The one door to the database. Nest makes it once and shares it.
@Injectable()
export class PrismaService extends PrismaClient implements OnModuleDestroy {
  constructor(config: ConfigService) {
    super({
      adapter: new PrismaPg({
        // getOrThrow: without an address, the app stops with a clear error.
        connectionString: config.getOrThrow<string>('DATABASE_URL'),
        connectionTimeoutMillis: 15_000, // don't wait forever
      }),
    });
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}
