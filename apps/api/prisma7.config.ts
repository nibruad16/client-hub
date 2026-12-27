import 'dotenv/config'; // reads the .env file
import { defineConfig } from 'prisma/config';

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
    seed: 'tsx prisma/seed.ts', // what "npx prisma db seed" runs
  },
  datasource: {
    // Migrations need the direct address, not the pooled one.
    url: process.env['DIRECT_URL'],
  },
});
