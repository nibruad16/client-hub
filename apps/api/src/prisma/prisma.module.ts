import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service.js';

// Global: every service can use the database without importing this module.
@Global()
@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
export class PrismaModule {}
