import { Module } from '@nestjs/common';
import { OwnerModule } from '../owner/owner.module.js';
import { ClientsController } from './clients.controller.js';
import { ClientsService } from './clients.service.js';

@Module({
  imports: [OwnerModule],
  controllers: [ClientsController],
  providers: [ClientsService],
})
export class ClientsModule {}
