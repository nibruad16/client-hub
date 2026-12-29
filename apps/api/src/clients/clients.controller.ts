import { Body, Controller, Get, Post } from '@nestjs/common';
import { ZodValidationPipe } from '../common/zod-validation.pipe.js';
import { ClientsService } from './clients.service.js';
import {
  createClientSchema,
  type CreateClientInput,
} from './create-client.schema.js';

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
