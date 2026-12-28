import { Logger, ServiceUnavailableException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { HealthService } from './health.service';

// A fake database, so this test needs no internet.
function serviceWith(queryRaw: jest.Mock) {
  return new HealthService({ $queryRaw: queryRaw } as unknown as PrismaService);
}

describe('HealthService', () => {
  it('says ok when the database answers', async () => {
    const service = serviceWith(jest.fn().mockResolvedValue([1]));
    await expect(service.check()).resolves.toEqual({
      status: 'ok',
      database: 'ok',
    });
  });

  it('gives 503 when the database does not answer', async () => {
    jest.spyOn(Logger.prototype, 'error').mockImplementation();
    const service = serviceWith(jest.fn().mockRejectedValue(new Error('down')));
    await expect(service.check()).rejects.toThrow(ServiceUnavailableException);
  });
});
