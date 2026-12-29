import { jest } from '@jest/globals';
import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { AppModule } from '../src/app.module.js';
import { PrismaService } from '../src/prisma/prisma.service.js';

// Sends real requests to the app, but with a fake database.
describe('/clients (e2e)', () => {
  const SARA_ID = 7;
  let app: INestApplication<App>;
  const db = {
    freelancer: { findUniqueOrThrow: jest.fn<() => Promise<unknown>>() },
    client: { findMany: jest.fn<() => Promise<unknown>>(), create: jest.fn<() => Promise<unknown>>() },
  };

  beforeEach(async () => {
    jest.resetAllMocks();
    db.freelancer.findUniqueOrThrow.mockResolvedValue({ id: SARA_ID });
    db.client.findMany.mockResolvedValue([]);
    db.client.create.mockResolvedValue({ id: 1 });

    const testModule = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(PrismaService)
      .useValue(db)
      .compile();
    app = testModule.createNestApplication({ logger: false });
    await app.init();
  });

  afterEach(() => app.close());

  it('GET asks only for my newest 20 clients', async () => {
    // Someone tries to choose the owner in the address. It must do nothing.
    await request(app.getHttpServer())
      .get('/clients?freelancerId=99')
      .expect(200)
      .expect([]);
    expect(db.client.findMany).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { freelancerId: SARA_ID },
        orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
        take: 20,
      }),
    );
  });

  it('POST saves a good client for me, as a LEAD', async () => {
    await request(app.getHttpServer())
      .post('/clients')
      .send({ name: '  Hotel Sun ', phone: '0911 000 000' })
      .expect(201);
    expect(db.client.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: {
          name: 'Hotel Sun',
          phone: '0911 000 000',
          status: 'LEAD',
          freelancerId: SARA_ID,
        },
      }),
    );
  });

  it.each([
    ['no name', {}, 'name'],
    ['only spaces as name', { name: '   ' }, 'name'],
    ['a bad email', { name: 'A', email: 'nope' }, 'email'],
    ['a bad phone', { name: 'A', phone: 'call me' }, 'phone'],
    ['an unknown status', { name: 'A', status: 'VIP' }, 'status'],
  ])('POST refuses %s', async (_case, body, field) => {
    const response = await request(app.getHttpServer())
      .post('/clients')
      .send(body)
      .expect(400);
    expect(response.body.fieldErrors).toHaveProperty(field);
    expect(db.client.create).not.toHaveBeenCalled();
  });

  it('POST refuses a freelancerId from the browser', async () => {
    await request(app.getHttpServer())
      .post('/clients')
      .send({ name: 'A', freelancerId: 99 })
      .expect(400);
    expect(db.client.create).not.toHaveBeenCalled();
  });

  it('POST refuses a request without a body', () =>
    request(app.getHttpServer()).post('/clients').expect(400));
});
