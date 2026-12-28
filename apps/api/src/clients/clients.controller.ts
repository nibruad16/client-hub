import { Body, Controller, Get, Post } from '@nestjs/common';
import { ZodValidationPipe } from '../common/zod-validation.pipe';
import { ClientsService } from './clients.service';
import {
  createClientSchema,
  type CreateClientInput,
} from './create-client.schema';

@Controller('clients')
export class ClientsController {
  constructor(private readonly clientsService: ClientsService) {}

  @Get()
  findNewest() {
    return this.clientsService.findNewest();
  }

  @Post() // answers 201 Created when it works
  create(
    @Body(new ZodValidationPipe(createClientSchema)) input: CreateClientInput,
  ) {
    return this.clientsService.create(input);
  }
}
