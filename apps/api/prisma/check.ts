// Proves the design works. Run it after the seed: npm run db:check
// It changes nothing: the delete test is undone at the end.
import { Prisma } from '../src/generated/prisma/client.js';
import { prisma } from './db.js';

function report(ok: boolean, text: string) {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${text}`);
  if (!ok) process.exitCode = 1;
}

async function main() {
  const sara = await prisma.freelancer.findUniqueOrThrow({
    where: { email: 'sara@example.com' },
  });
  const abel = await prisma.freelancer.findUniqueOrThrow({
    where: { email: 'abel@example.com' },
  });

  // 1. Each freelancer gets only their own clients.
  const saraClients = await prisma.client.findMany({
    where: { freelancerId: sara.id },
    orderBy: { createdAt: 'desc' },
  });
  report(
    saraClients.length > 0 &&
      saraClients.every((c) => c.freelancerId === sara.id),
    `Sara sees only their own clients (${saraClients.length})`,
  );

  // 2. Notes in two steps: note -> client -> freelancer.
  const abelNotes = await prisma.note.findMany({
    where: { client: { freelancerId: abel.id } },
    include: { client: true },
  });
  report(
    abelNotes.length > 0 &&
      abelNotes.every((n) => n.client.freelancerId === abel.id),
    `Abel sees only their own notes (${abelNotes.length})`,
  );

  // 3. Abel types the address of Sara's client. They must get nothing.
  const stolen = await prisma.client.findFirst({
    where: { id: saraClients[0].id, freelancerId: abel.id },
  });
  report(stolen === null, "Abel can't open Sara's client by its id");

  // 4. A note for a client that doesn't exist. P2003 = foreign key error.
  try {
    await prisma.note.create({ data: { text: 'lost note', clientId: -1 } });
    report(false, 'The database accepted a note without a real client');
  } catch (error) {
    const refused =
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === 'P2003';
    if (!refused) throw error;
    report(
      true,
      'The database refuses a note for a client that does not exist',
    );
  }

  // 5. Deleting a client deletes their notes. We undo it at the end.
  const undo = new Error('undo');
  try {
    await prisma.$transaction(
      async (tx) => {
        const client = await tx.client.create({
          data: {
            name: 'Temporary',
            freelancerId: sara.id,
            notes: { create: { text: 'bye' } },
          },
        });
        await tx.client.delete({ where: { id: client.id } });
        const left = await tx.note.count({ where: { clientId: client.id } });
        report(left === 0, 'Deleting a client deletes their notes');
        throw undo;
      },
      // The database is far away, so wait longer than the normal 2 and 5 seconds.
      { maxWait: 15_000, timeout: 20_000 },
    );
  } catch (error) {
    if (error !== undo) throw error;
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
