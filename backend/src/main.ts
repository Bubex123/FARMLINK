import { NestFactory } from '@nestjs/core';
import { ValidationPipe, Logger } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import helmet from 'helmet';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const logger = new Logger('Bootstrap');

  const port = process.env.API_PORT || 3000;
  const apiPrefix = process.env.API_PREFIX || 'api';

  // Security
  app.use(helmet());

  // API Prefix
  app.setGlobalPrefix(apiPrefix);

  // Global validation pipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // CORS
  app.enableCors({
    origin: process.env.CORS_ORIGIN?.split(',') || '*',
    credentials: true,
  });

  // Swagger Documentation
  const config = new DocumentBuilder()
    .setTitle('FarmLink API')
    .setDescription('Egg & Poultry Marketplace Platform API')
    .setVersion('1.0')
    .addBearerAuth()
    .addTag('Auth', 'Authentication endpoints')
    .addTag('Users', 'User management')
    .addTag('Sellers', 'Seller management')
    .addTag('Products', 'Product management')
    .addTag('Orders', 'Order processing')
    .addTag('Payments', 'Payment processing')
    .addTag('Deliveries', 'Delivery tracking')
    .addTag('Disputes', 'Dispute management')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup(`${apiPrefix}/docs`, app, document);

  await app.listen(port);
  logger.log(`🚀 FarmLink API Server running on http://localhost:${port}/${apiPrefix}`);
  logger.log(`📚 Swagger Documentation: http://localhost:${port}/${apiPrefix}/docs`);
}

bootstrap().catch((err) => {
  console.error('Failed to start application:', err);
  process.exit(1);
});
