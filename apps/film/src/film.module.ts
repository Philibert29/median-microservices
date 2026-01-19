import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { FilmController } from './presentation/film.controller';
import { CreateFilmUseCase } from './use-cases/create-film.use-case';
import { PrismaFilmRepository } from './infrastructure/repositories/prisma-film.repository';
import { IFilmRepository } from './domain/repositories/film-repository.interface';
import { PrismaModule } from './infrastructure/prisma/prisma.module';
import { IEventBus } from './domain/ports/event-bus.port';
import { NestjsEventBusAdapter } from './infrastructure/adapters/nestjs-event-bus.adapter';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, // Rend les variables dispos partout (notamment dans PrismaModule)
      envFilePath: '.env', // Lit le fichier .env juste à côté
    }),

    PrismaModule,
    
    // Configuration du Client pour émettre les events
    ClientsModule.register([
      {
        name: 'EVENT_HUB',
        transport: Transport.TCP,
        options: {
          host: '127.0.0.1',
          port: 3002, // On vise la Gateway pour l'exemple (elle écoute sur 3000 en HTTP mais peut aussi écouter en TCP)
        },
      },
    ]),
  ],
  controllers: [FilmController],
  providers: [
    CreateFilmUseCase,
    { provide: IFilmRepository, useClass: PrismaFilmRepository },
    // Injection du Bus
    { provide: IEventBus, useClass: NestjsEventBusAdapter }, 
  ],
})
export class FilmModule {}