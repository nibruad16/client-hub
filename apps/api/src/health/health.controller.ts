import { Controller, Get } from '@nestjs/common';
import { HealthService } from './health.service.js';

// The waiter: takes the request and gives back the answer. No logic here.
@Controller('health')
export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  @Get()
  check() {
    return this.healthService.check();
  }
}
