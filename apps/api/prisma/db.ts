import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client.js';

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error('DATABASE_URL is missing. Add it to apps/api/.env');
}

// The connection that seed.ts and check.ts share.
export const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString }),
});
