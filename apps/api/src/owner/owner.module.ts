import { Module } from '@nestjs/common';
import { CurrentOwnerService } from './current-owner.service.js';

@Module({
  providers: [CurrentOwnerService],
  exports: [CurrentOwnerService],
})
export class OwnerModule {}
