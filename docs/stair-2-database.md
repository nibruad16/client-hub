# Stair 2: how the database works

Claude wrote this code. It becomes yours when you can explain it and write it again.

## 1. Read the files in this order

1. **`prisma/schema.prisma`**: your notebook design, as code.
2. **`prisma/migrations/.../migration.sql`**: the SQL that Prisma made from it.
3. **`prisma/seed.ts`**: adds 2 freelancers, 10 clients and their notes.
4. **`prisma/check.ts`**: five checks of the rules.

## 2. From your notebook to Prisma

| In your notebook | In Prisma |
|---|---|
| a table | `model Client { }` |
| primary key | `@id @default(autoincrement())` |
| must | `name String` |
| empty OK | `email String?` |
| unique | `@unique` |
| only LEAD, ACTIVE or DONE | `enum ClientStatus` |
| when it was made | `@default(now())` |
| the link column | `freelancerId Int` |
| the line between two tables | `@relation(fields: [freelancerId], references: [id])` |
| delete the notes with the client | `onDelete: Cascade` |

`clients Client[]` is **not a column**. It only lets you write `freelancer.clients` in code.

## 3. Two choices Claude made. Do you agree?

- **A freelancer who still has clients can't be deleted** (`onDelete: Restrict`), so nobody loses all their clients by accident.
- **There is an index on `freelancerId` + `createdAt`**, because the app will ask "my clients, newest first" all the time.

## 4. The most important line

```ts
where: { id: clientId, freelancerId: me }
```

All clients are in one big room. This line checks the name tag. Forget it once, and Abel can open Sara's client. See check 3 in `check.ts`.

## 5. Make it yours

1. Close `schema.prisma`. Write the three models again on paper, from memory. Then compare.
2. In Prisma Studio, find who owns the note "Asked for a lower price." Say the path out loud.
3. **The change challenge:** add an empty-OK `phone` to Client, without losing the 10 clients. Then run:

```
npx prisma migrate dev --name add-client-phone
npx prisma generate
```

Read the new SQL file. How many lines is it, and why so few?

## 6. Before you say "Test me on stair 2"

- What is a migration, and why not change the table by hand?
- What does Prisma do for you, and what does it hide?
- What is an index, and what does it cost?
- Why is the database address never in the code?
- The seed runs twice. What happens, and why?
