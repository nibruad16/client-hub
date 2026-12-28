import { BadRequestException, PipeTransform } from '@nestjs/common';
import { z } from 'zod';

// The guard at the door. It runs BEFORE the controller method.
// Good data goes through. Bad data gets 400 and never reaches the service.
export class ZodValidationPipe<
  Schema extends z.ZodType,
> implements PipeTransform<unknown, z.output<Schema>> {
  constructor(private readonly schema: Schema) {}

  transform(value: unknown): z.output<Schema> {
    const result = this.schema.safeParse(value);
    if (result.success) return result.data;

    const { formErrors, fieldErrors } = z.flattenError(result.error);
    throw new BadRequestException({
      statusCode: 400,
      message: formErrors[0] ?? 'Please check the marked fields.',
      fieldErrors, // for example: { name: ['Name is required.'] }
    });
  }
}
