"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const app_module_1 = require("./app.module");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.useGlobalPipes(new common_1.ValidationPipe({ whitelist: true }));
    app.enableCors();
    const config = new swagger_1.DocumentBuilder()
        .setTitle('Hospital Room Reservation API')
        .setDescription(`Resource allocation system for hospital room reservations.
      
**Room Requirements:**
- NORMAL → 1 Flat Bed + 2 Normal Masks
- OXYGEN → 2 Oxygen Cylinders + 1 Recliner Bed + 2 Non-Rebreather Masks  
- ICU    → 1 Ventilator + 1 Recliner Bed + 1 Oxygen Cylinder

A room can only be reserved when the room itself AND all its required resources are available.`)
        .setVersion('1.0')
        .build();
    swagger_1.SwaggerModule.setup('api', app, swagger_1.SwaggerModule.createDocument(app, config));
    const port = process.env.PORT ?? 3000;
    await app.listen(port);
    console.log(`App running at http://localhost:${port}`);
    console.log(`Swagger at http://localhost:${port}/api`);
}
bootstrap();
//# sourceMappingURL=main.js.map