import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';
import { PrismaService } from './../src/prisma/prisma.service';

// Sends real requests to the app, but with a fake database.
describe('GET /health (e2e)', () => {
  let app: INestApplication<App>;
  const queryRaw = jest.fn();

  beforeEach(async () => {
    const testModule = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(PrismaService)
      .useValue({ $queryRaw: queryRaw })
      .compile();

    app = testModule.createNestApplication({ logger: false });
    await app.init();
  });

  it('answers 200 when the database works', () => {
    queryRaw.mockResolvedValue([1]);
    return request(app.getHttpServer())
      .get('/health')
      .expect(200)
      .expect({ status: 'ok', database: 'ok' });
  });

  it('answers 503 when the database is down', () => {
    queryRaw.mockRejectedValue(new Error('down'));
    return request(app.getHttpServer())
      .get('/health')
      .expect(503)
      .expect({ status: 'error', database: 'down' });
  });

  afterEach(async () => {
    await app.close();
  });
});
