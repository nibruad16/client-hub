# Client Hub

A small app where freelancers keep their clients and their notes about each client.

## Folders

```
Client Hub/
├─ apps/
│  └─ api/                  the backend (NestJS)
│     ├─ prisma/
│     │  ├─ schema.prisma   the tables: START HERE
│     │  ├─ migrations/     the SQL that makes the tables
│     │  ├─ seed.ts         adds example data
│     │  ├─ check.ts        proves the design works
│     │  └─ db.ts           the connection seed.ts and check.ts use
│     ├─ prisma7.config.ts  Prisma settings
│     ├─ .env.example       shows which secrets are needed
│     └─ src/               the API code (stair 3)
└─ docs/                    study notes
```

The website will live in `apps/web` (stair 4).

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

Study notes: [docs/stair-2-database.md](docs/stair-2-database.md)
