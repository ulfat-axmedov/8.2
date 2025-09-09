import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Global validation pipe
  app.useGlobalPipes(new ValidationPipe());

  // CORS yoqish
  app.enableCors();

  // Global prefix
  app.setGlobalPrefix('api');

  // Swagger sozlamalari
  const config = new DocumentBuilder()
    .setTitle('O\'quv Markazi API')
    .setDescription('O\'quv markazi kurslar va talabalarni boshqarish uchun API dokumentatsiyasi')
    .setVersion('1.0')
    .addTag('courses', 'Kurslar bilan bog\'liq operatsiyalar')
    .addTag('students', 'Talabalar bilan bog\'liq operatsiyalar')
    .addTag('health', 'Tizim holati')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document, {
    customSiteTitle: 'O\'quv Markazi API',
    swaggerOptions: {
      persistAuthorization: true,
    },
  });

  const port = process.env.PORT || 3000;
  await app.listen(port);

  console.log(`O'quv markazi ilovasi ${port} portida ishlamoqda`);
  console.log(`API: http://localhost:${port}/api`);
  console.log(`Swagger dokumentatsiya: http://localhost:${port}/api/docs`);
}

bootstrap();
