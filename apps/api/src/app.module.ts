import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ClientsModule } from './clients/clients.module.js';
import { HealthModule } from './health/health.module.js';
import { PrismaModule } from './prisma/prisma.module.js';

// The main box. Every part of the app is listed here.
@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }), // reads .env
    PrismaModule,
    HealthModule,
    ClientsModule,
  ],
})
export class AppModule {}
