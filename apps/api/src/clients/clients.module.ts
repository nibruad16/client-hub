import { Module } from '@nestjs/common';
import { OwnerModule } from '../owner/owner.module';
import { ClientsController } from './clients.controller';
import { ClientsService } from './clients.service';

@Module({
  imports: [OwnerModule],
  controllers: [ClientsController],
  providers: [ClientsService],
})
export class ClientsModule {}
