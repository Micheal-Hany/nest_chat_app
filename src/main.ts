import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import { AllExceptionsFilter } from '../common';
import { LoggingInterceptor } from '../common';
import { TransformInterceptor } from '../common';
import { RequestIdMiddleware } from '../common';
import { LoggerProvider } from '../common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
   });

  // Custom logger
  const logger = app.get(LoggerProvider);
  app.useLogger(logger);

  // Global middleware
  app.use(new RequestIdMiddleware().use);

  // Global pipes
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
      forbidNonWhitelisted: true,
    }),
  );

  // Global filters
  app.useGlobalFilters(new AllExceptionsFilter());

  // Global interceptors
  app.useGlobalInterceptors(
    new LoggingInterceptor(),
    new TransformInterceptor(),
  );

  // CORS
  app.enableCors({
    origin: ['http://localhost:3000', 'http://localhost:3001'],
    credentials: true,
  });

  const port = process.env.PORT || 3000;
  await app.listen(port);
  
  logger.log(`Application is running on: http://localhost:${port}`, 'Bootstrap');
}

bootstrap();