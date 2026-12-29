import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

// NO LOGIN YET: everybody who opens the app is this demo freelancer.
// This is the ONLY place that decides who "me" is. In stair 7, the login
// replaces it. Never take the freelancer id from the browser.
const DEMO_OWNER_EMAIL = 'sara@example.com';

@Injectable()
export class CurrentOwnerService {
  private id?: number;

  constructor(private readonly prisma: PrismaService) {}

  async getFreelancerId(): Promise<number> {
    if (this.id === undefined) {
      const owner = await this.prisma.freelancer.findUniqueOrThrow({
        where: { email: DEMO_OWNER_EMAIL },
        select: { id: true },
      });
      this.id = owner.id; // remember it, so we ask the database only once
    }
    return this.id;
  }
}
