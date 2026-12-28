import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ClientsModule } from './clients/clients.module';
import { HealthModule } from './health/health.module';
import { PrismaModule } from './prisma/prisma.module';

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
