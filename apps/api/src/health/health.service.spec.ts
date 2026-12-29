import { jest } from '@jest/globals';
import { Logger, ServiceUnavailableException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { HealthService } from './health.service.js';

// A fake database, so this test needs no internet.
function serviceWith(queryRaw: () => Promise<unknown>) {
  return new HealthService({ $queryRaw: queryRaw } as unknown as PrismaService);
}

describe('HealthService', () => {
  it('says ok when the database answers', async () => {
    const service = serviceWith(() => Promise.resolve([1]));
    await expect(service.check()).resolves.toEqual({
      status: 'ok',
      database: 'ok',
    });
  });

  it('gives 503 when the database does not answer', async () => {
    jest.spyOn(Logger.prototype, 'error').mockImplementation(() => undefined);
    const service = serviceWith(() => Promise.reject(new Error('down')));
    await expect(service.check()).rejects.toThrow(ServiceUnavailableException);
  });
});
