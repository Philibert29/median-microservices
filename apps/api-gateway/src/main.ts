import { NestFactory } from '@nestjs/core';
import { ApiGatewayModule } from './api-gateway.module';
import { Transport } from '@nestjs/microservices';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

// apps/api-gateway/src/main.ts
async function bootstrap() {
  const app = await NestFactory.create(ApiGatewayModule);
  
  // On connecte aussi le microservice TCP sur le port 3000 (ou un autre)
 app.connectMicroservice({
    transport: Transport.TCP,
    options: {
      host: '127.0.0.1',
      port: 3002,
  }});

  const config = new DocumentBuilder()
    .setTitle('Ciné-App Microservices API')
    .setDescription('Point d\'entrée unique pour la gestion des Films, Cinémas et Réservations')
    .setVersion('1.0')
    .addTag('Films') // Catégorie pour ton travail
    .addBearerAuth() // Si tu utilises des JWT plus tard
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  await app.startAllMicroservices(); // <--- Important
  await app.listen(3000);
}
bootstrap();