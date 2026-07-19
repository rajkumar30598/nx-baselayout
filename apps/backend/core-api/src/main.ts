import { Logger, ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { API } from '@org/types/constants';
import { AppModule } from './app/app.module';
import { getServerEnv } from './config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const globalPrefix = API.globalPrefix;
  app.setGlobalPrefix(globalPrefix);

  // Validate + strip unknown properties on every request body.
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));

  // Allow the web app (different origin/port) to call the API.
  app.enableCors({
    origin: process.env.WEB_ORIGIN?.split(',') ?? [...API.defaultWebOrigins],
  });

  const { port } = getServerEnv();
  await app.listen(port);
  Logger.log(`🚀 API running on: http://localhost:${port}/${globalPrefix}`);
}

bootstrap();
