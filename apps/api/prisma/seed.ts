// Adds invented example data. Run it with: npx prisma db seed
import { prisma } from './db.js';

const freelancers = [
  {
    name: 'Sara Example',
    email: 'sara@example.com',
    clients: [
      {
        name: 'Hotel Blue',
        email: 'info@hotelblue.example',
        company: 'Hotel Blue',
        status: 'ACTIVE',
        notes: [
          'Wants the website before March.',
          'Prefers a call in the morning.',
        ],
      },
      {
        name: 'Cafe Sun',
        email: 'hello@cafesun.example',
        company: 'Cafe Sun',
        status: 'ACTIVE',
        notes: ['Call again on Monday.'],
      },
      {
        name: 'Marta Lopez',
        status: 'LEAD',
        notes: ['No email yet. Met at an event.'],
      },
      {
        name: 'Green Garden',
        company: 'Green Garden Ltd',
        status: 'LEAD',
        notes: [],
      },
      {
        name: 'Book Corner',
        email: 'team@bookcorner.example',
        company: 'Book Corner',
        status: 'DONE',
        notes: ['Paid in full.'],
      },
      {
        name: 'Tom Reed',
        email: 'tom@reed.example',
        status: 'DONE',
        notes: [],
      },
    ],
  },
  {
    name: 'Abel Example',
    email: 'abel@example.com',
    clients: [
      {
        name: 'Shop Star',
        email: 'owner@shopstar.example',
        company: 'Shop Star',
        status: 'ACTIVE',
        notes: ['Asked for a lower price.'],
      },
      {
        name: 'Fit Gym',
        email: 'office@fitgym.example',
        company: 'Fit Gym',
        status: 'LEAD',
        notes: [],
      },
      {
        name: 'Lina Berg',
        status: 'LEAD',
        notes: ['Send two examples of my work.'],
      },
      { name: 'Blue Taxi', company: 'Blue Taxi', status: 'DONE', notes: [] },
    ],
  },
] as const;

async function main() {
  for (const { clients, ...person } of freelancers) {
    // upsert = update if it exists, insert if it doesn't. So no duplicates.
    const freelancer = await prisma.freelancer.upsert({
      where: { email: person.email },
      update: {},
      create: person,
    });

    const already = await prisma.client.count({
      where: { freelancerId: freelancer.id },
    });
    if (already > 0) {
      console.log(`${person.name} already has ${already} clients. Skipped.`);
      continue;
    }

    for (const { notes, ...client } of clients) {
      await prisma.client.create({
        data: {
          ...client,
          freelancerId: freelancer.id, // the name tag
          notes: { create: notes.map((text) => ({ text })) },
        },
      });
    }
    console.log(`${person.name}: added ${clients.length} clients.`);
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
