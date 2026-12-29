import { Injectable } from '@nestjs/common';
import { CurrentOwnerService } from '../owner/current-owner.service.js';
import { PrismaService } from '../prisma/prisma.service.js';
import type { CreateClientInput } from './create-client.schema.js';

const MAX_CLIENTS = 20;

// Send only what the page needs. Less data, fewer leaks.
const clientFields = {
  id: true,
  name: true,
  email: true,
  phone: true,
  company: true,
  status: true,
  createdAt: true,
} as const;

@Injectable()
export class ClientsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly owner: CurrentOwnerService,
  ) {}

  async findNewest() {
    const freelancerId = await this.owner.getFreelancerId();
    return this.prisma.client.findMany({
      where: { freelancerId }, // the name tag: only MY clients
      orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
      take: MAX_CLIENTS,
      select: clientFields,
    });
  }

  async create(input: CreateClientInput) {
    const freelancerId = await this.owner.getFreelancerId();
    return this.prisma.client.create({
      data: { ...input, freelancerId }, // the owner comes from us, not the browser
      select: clientFields,
    });
  }
}
