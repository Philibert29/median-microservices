import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { FilmModule } from './film.module';

async function bootstrap() {
  // On crée un Microservice au lieu d'une app classique
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    FilmModule,
    {
      transport: Transport.TCP, // On communique en TCP (interne)
      options: {
        host: '127.0.0.1',
        port: 3001, // Port spécifique pour le service Film (différent de la Gateway)
      },
    },
  );

  await app.listen();
  console.log('🎬 Microservice Film is listening on port 3001');
}
bootstrap();