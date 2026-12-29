import { z } from 'zod';
import { ClientStatus } from '../generated/prisma/enums.js';

// The rules for a new client. One schema gives us the check AND the type.
// strictObject refuses unknown fields, so nobody can send a "freelancerId".
export const createClientSchema = z.strictObject({
  name: z
    .string('Name is required.')
    .trim()
    .min(1, 'Name is required.')
    .max(100, 'Name can have 100 characters at most.'),
  email: z
    .email('This does not look like an email.')
    .max(200, 'Email can have 200 characters at most.')
    .optional(),
  phone: z
    .string()
    .trim()
    .regex(
      /^\+?[0-9 ()-]{6,20}$/,
      'Use 6 to 20 numbers. It can start with a +.',
    )
    .optional(),
  company: z
    .string()
    .trim()
    .max(100, 'Company can have 100 characters at most.')
    .optional(),
  status: z
    .enum(ClientStatus, 'Status must be LEAD, ACTIVE or DONE.')
    .default('LEAD'),
});

export type CreateClientInput = z.infer<typeof createClientSchema>;
