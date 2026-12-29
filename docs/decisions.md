# Why we built it this way

Every choice here has five parts: the problem, the options, our choice, what we give up,
and when we would change it. No choice is perfect. A good developer knows the price.

## 1. A separate website and API

- **Problem:** people need pages to look at, and something safe must talk to the database.
- **Options:** (a) one Next.js app that does both jobs, (b) a website and an API as two programs.
- **Our choice:** two programs. Other programs can use the API too: a later project, LeadFlow
  (n8n), will save leads through it. The rules then live in one place. It is also good practice,
  because many teams work this way.
- **What we give up:** simplicity. Two programs to run and put online, and one more trip over
  the network for each page.
- **Honestly:** for an app this small, Next.js alone could do the backend job too.
- **We would change it if:** only the website ever used the data. Then one app is less work.

## 2. Next.js for the website

- **Problem:** we need pages that load data, show a form, and work on a phone.
- **Options:** Next.js, React with Vite, or plain HTML pages made by the backend.
- **Our choice:** Next.js. It gets the data on the server, so the browser never needs the address
  of our API. Pages, loading screens and error screens are ready to use. Many jobs ask for it.
- **What we give up:** it has a lot to learn (server and client components), and it changes often.
- **Honestly:** for an app that lives fully behind a login, React with Vite is simpler and also fine.
- **We would change it if:** the app became one very interactive screen, like a drawing tool.

## 3. NestJS for the API

- **Problem:** backend code gets messy when every developer puts things in a different place.
- **Options:** Express or Fastify (small and free), NestJS (clear structure), FastAPI (Python).
- **Our choice:** NestJS. Every feature has the same shape: module, controller, service. Login,
  tests and background jobs have ready pieces for the later stairs.
- **What we give up:** more files, and more ideas to learn before the first result.
- **Honestly:** we have three addresses today. Express could do that in one or two files.
- **We would change it if:** the API stayed tiny, or if most of the work became Python AI work.

## 4. PostgreSQL on Neon

- **Problem:** a client belongs to a freelancer, and a note belongs to a client. These links must
  never break, and the data must stay when the app restarts.
- **Options:** PostgreSQL, MySQL, MongoDB, SQLite. And where: on our laptop, or online.
- **Our choice:** PostgreSQL, because it protects the links itself: it refuses a note for a client
  that does not exist. Later it can also search by meaning (pgvector) for the AI part. Neon gives
  it to us online with a free plan, so the laptop and the live app can both reach it.
- **What we give up:** speed from our laptop, because the database is in Frankfurt. The free plan
  can also sleep, so the first request may be slow.
- **Honestly:** MySQL would work just as well for the tables we have today.
- **We would change it if:** we had to work without internet (PostgreSQL in Docker), or if a
  company already used another database.

## 5. Prisma to talk to the database

- **Problem:** SQL written as text inside our code can have a wrong column name, and we find out
  only when it runs.
- **Options:** plain SQL, Drizzle (close to SQL), Prisma.
- **Our choice:** Prisma. One file describes the tables. From it we get the migrations and typed
  code, so a wrong field name is an error before we run the app.
- **What we give up:** Prisma hides the SQL. We can write a slow query and not notice, so we still
  need to learn SQL.
- **Honestly:** Drizzle is also a good choice, and plain SQL would be fine for three tables.
- **We would change it if:** most of our queries became big reports. For one special query, we can
  write plain SQL inside Prisma.

## 6. Checking the data in the API

- **Problem:** people make mistakes, and anyone can skip our form and call the API directly.
- **Options:** check in the form, in the API, in the database, or in more than one place.
- **Our choice:** the API always checks, with zod. It is the door that every program must use:
  the website today, LeadFlow later. The form only shows the answer. The database is the last
  wall: it protects the links, the required columns and the unique emails.
- **What we give up:** the user must press Save to see a mistake, because that needs one trip to
  the API.
- **Honestly:** many good apps check in the form too, because it is faster for the user. That is an
  extra for comfort, never a replacement for the check in the API.
- **We would change it if:** the form got long. Then we would add quick checks in the form and keep
  the ones in the API.

## 7. The website and the API both on Vercel

- **Problem:** the app must run on a computer that is always online, for free, without a bank card.
- **Options:** Render for the API and Vercel for the website, both on Vercel, or our own server.
- **Our choice:** both on Vercel, as two projects from the same repository. We planned Render first,
  but it asked for a card even for the free plan. Vercel can run NestJS, and it has a region in
  Frankfurt, next to our database.
- **What we give up:** on Vercel the API runs as a function, not as a program that is always on.
  The first request after a quiet time is slower, and one request can take 5 minutes at most.
- **Honestly:** a program like NestJS feels more at home on Render. For an app this small, the
  user will not notice a big difference.
- **We would change it if:** we need long jobs, like an agent that works for 20 minutes. The API is
  a separate program, so we can move it without changing the website's code.
- **What we learned:** the first deploy built fine but crashed when it started. NestJS 12 only comes
  as modern modules (ESM). Our API used the older style (CommonJS), and Vercel turns off the Node
  feature that lets the old style load the new one. So we moved the API to ESM. That is why our
  imports end in `.js`.
