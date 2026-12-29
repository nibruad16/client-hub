# Client Hub

A small app where freelancers keep their clients and their notes about each client.

## Folders

```
Client Hub/
├─ apps/
│  ├─ web/                  the website (Next.js)
│  │  ├─ app/clients/       the clients page, its screens and the form
│  │  └─ lib/api.ts         the one place that calls the API
│  └─ api/                  the backend (NestJS)
│     ├─ prisma/
│     │  ├─ schema.prisma   the tables: START HERE
│     │  ├─ migrations/     the SQL that makes the tables
│     │  ├─ seed.ts         adds example data
│     │  ├─ check.ts        proves the design works
│     │  └─ db.ts           the connection seed.ts and check.ts use
│     ├─ prisma7.config.ts  Prisma settings
│     ├─ .env.example       shows which secrets are needed
│     └─ src/
│        ├─ main.ts         starts the API
│        ├─ app.module.ts   lists every part of the app
│        ├─ prisma/         the one door to the database
│        ├─ health/         GET /health: is the API alive?
│        ├─ clients/        GET and POST /clients
│        ├─ owner/          decides who "me" is (no login yet)
│        └─ common/         the guard that checks incoming data
└─ docs/                    study notes
```

## Start the database

You need Node 24 and a free Neon database. Put both Neon addresses in `apps/api/.env`, then run inside `apps/api`:

```
npm install
npx prisma migrate deploy
npx prisma generate
npx prisma db seed
npm run db:check
npx prisma studio
```

## Start the API

Inside `apps/api`:

```
npm run start:dev
```

Then open http://localhost:3001/health

## Start the website

In a second terminal, inside `apps/web`:

```
npm install
npm run dev
```

Then open http://localhost:3000/clients

## Put it online

Two Vercel projects from this repository. Both run in Frankfurt (see each `vercel.json`).

| Project | Root directory | Setting it needs |
|---|---|---|
| API | `apps/api` | `DATABASE_URL`: the pooled Neon address |
| Website | `apps/web` | `API_URL`: the address of the live API |

Each push to `main` puts the new version online. If a push has a new migration, first run
`npx prisma migrate deploy` inside `apps/api`.

## Study notes

- [Why we built it this way](docs/decisions.md)
- [Stair 2: the database](docs/stair-2-database.md)
- [Stair 3: the backend](docs/stair-3-backend.md)
- [Stairs 4 and 5: the clients page](docs/stairs-4-5-clients.md)
