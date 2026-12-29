import {
  Injectable,
  Logger,
  ServiceUnavailableException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

// The cook: does the real work.
@Injectable()
export class HealthService {
  private readonly logger = new Logger(HealthService.name);

  constructor(private readonly prisma: PrismaService) {}

  async check() {
    try {
      await this.prisma.$queryRaw`SELECT 1`; // the smallest possible question
      return { status: 'ok', database: 'ok' };
    } catch (error) {
      // Details go to our logs. The visitor gets only a short answer.
      this.logger.error('The database does not answer', error);
      throw new ServiceUnavailableException({
        status: 'error',
        database: 'down',
      });
    }
  }
}
