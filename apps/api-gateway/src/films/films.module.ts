import { Module } from '@nestjs/common';
import { FilmsController } from './films.controller';
import { ClientsModule, Transport } from '@nestjs/microservices';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'FILM_SERVICE', // Le nom qu'on utilisera pour injecter le client
        transport: Transport.TCP,
        options: {
          host: '127.0.0.1',
          port: 3001, // Le même port que dans le main.ts de l'app Film !
        },
      },
    ]),
  ],
  controllers: [FilmsController],
})
export class FilmsModule {}