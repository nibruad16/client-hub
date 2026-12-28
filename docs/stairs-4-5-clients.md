# Stairs 4 and 5: see my clients, add a client

## 1. Seeing the list (GET /clients)

```
/clients in the browser
  -> apps/web/app/clients/page.tsx       runs on the server
  -> apps/web/lib/api.ts                 the one place that calls our API
  -> clients.controller.ts               takes the request
  -> clients.service.ts                  asks who "me" is, then gets my clients
  -> current-owner.service.ts            decides who "me" is
  -> PrismaService -> PostgreSQL
```

Next.js picks the right screen: `loading.tsx` while waiting, `error.tsx` when it fails.
`client-list.tsx` shows the list, or the empty screen.

## 2. Adding a client (POST /clients)

```
add-client-form.tsx                      the user presses Save
  -> actions.ts                          a server action: runs on the website's server
  -> lib/api.ts
  -> zod-validation.pipe.ts              the guard: bad data stops here with 400
  -> clients.controller.ts -> clients.service.ts -> database
  <- 201, and refresh() gets the new list
```

The rules are in `create-client.schema.ts`.

## 3. Three rules that keep it safe

- **The server decides the owner.** There is no login yet, so everybody is the demo
  freelancer Sara. The only place that says so is `current-owner.service.ts`.
- **The API checks everything.** Anyone can skip the form and call the API directly.
- **The save button is off while it saves,** so a double click can't add two clients.

## 4. Run it

Two terminals: `npm run start:dev` in `apps/api`, and `npm run dev` in `apps/web`.
Then open http://localhost:3000/clients

## 5. Can you explain these?

- Tell the full trip, from opening `/clients` to seeing the names.
- Server component or client component: how do you choose?
- Why check on the server if the form already checks?
- What is a pipe, and when does it run?
- A user saves but still sees the old list. Why?
