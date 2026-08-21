import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(new ValidationPipe({ whitelist: true }));
  app.enableCors();

  const config = new DocumentBuilder()
    .setTitle('Hospital Room Reservation API')
    .setDescription(
      `Resource allocation system for hospital room reservations.
      
**Room Requirements:**
- NORMAL → 1 Flat Bed + 2 Normal Masks
- OXYGEN → 2 Oxygen Cylinders + 1 Recliner Bed + 2 Non-Rebreather Masks  
- ICU    → 1 Ventilator + 1 Recliner Bed + 1 Oxygen Cylinder

A room can only be reserved when the room itself AND all its required resources are available.`,
    )
    .setVersion('1.0')
    .build();

  SwaggerModule.setup('api', app, SwaggerModule.createDocument(app, config));

  const port = process.env.PORT ?? 3000;
  await app.listen(port);
  console.log(`App running at http://localhost:${port}`);
  console.log(`Swagger at http://localhost:${port}/api`);
}

bootstrap();
