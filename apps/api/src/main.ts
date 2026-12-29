import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableShutdownHooks(); // close the database connection when the app stops
  // 3001, because the website will use 3000. Online, the host chooses PORT.
  await app.listen(process.env.PORT ?? 3001);
}
void bootstrap();
