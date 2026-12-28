# Stair 3: how the backend works

## 1. The parts

| Part | Its job | In our code |
|---|---|---|
| Entrance | starts the app and opens the port | `src/main.ts` |
| Module | a box that keeps one topic together | `src/app.module.ts`, `src/health/health.module.ts` |
| Controller | takes the request, gives the answer | `src/health/health.controller.ts` |
| Service | does the work and knows the rules | `src/health/health.service.ts` |
| Database door | the one connection everybody shares | `src/prisma/prisma.service.ts` |
| Settings | secrets and settings, outside the code | `ConfigModule` + `.env` |

## 2. The trip of one request

```
GET /health
  -> HealthController.check()     takes the request
  -> HealthService.check()        asks: is the database awake?
  -> PrismaService                the door
  -> PostgreSQL                   SELECT 1
  <- 200 { "status": "ok", "database": "ok" }
```

If the database does not answer: `503 { "status": "error", "database": "down" }`.
The details go to our logs, never to the visitor.

## 3. Dependency injection

`HealthService` needs the database, but it never writes `new PrismaService()`.
It asks in the constructor, and Nest gives it the shared one:

```ts
constructor(private readonly prisma: PrismaService) {}
```

- One shared connection pool, not a new one for every service.
- A test can give a **fake** database. See `health.service.spec.ts`.

## 4. Run it

Inside `apps/api`: `npm run start:dev`, then open http://localhost:3001/health

## 5. Can you explain these?

- Why can't the website talk to the database directly?
- What is the job of a controller, and what is the job of a service?
- What is dependency injection, and what do we win with it?
- Why NestJS here, and when is it too much?
- What is the difference between 401, 403, 404 and 503?
