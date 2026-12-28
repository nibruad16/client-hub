import { Module } from '@nestjs/common';
import { CurrentOwnerService } from './current-owner.service';

@Module({
  providers: [CurrentOwnerService],
  exports: [CurrentOwnerService],
})
export class OwnerModule {}
