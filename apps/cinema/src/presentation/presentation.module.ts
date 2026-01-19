import { Module } from '@nestjs/common';

import { PrismaModule } from '../infrastructure/database/prisma/prisma.module';
import { PrismaService } from '../infrastructure/database/prisma/prisma.service';

import { CinemasController } from './controllers/cinemas.controller';
import { PrismaCinemaRepository } from '../infrastructure/database/repositories/prisma-cinema.repository';
import { CreateCinemaUseCase } from '../application/use-cases/create-cinema.usecase';
import { ListCinemasUseCase } from '../application/use-cases/list-cinemas.usecase';

import { RoomsController } from './controllers/rooms.controller';
import { PrismaRoomRepository } from '../infrastructure/database/repositories/prisma-room.repository';
import { CreateRoomUseCase } from '../application/use-cases/create-room.usecase';
import { ListRoomsByCinemaUseCase } from '../application/use-cases/list-rooms-by-cinema.usecase';

import { SessionsController } from './controllers/sessions.controller';
import { PrismaSessionRepository } from '../infrastructure/database/repositories/prisma-session.repository';
import { CreateSessionUseCase } from '../application/use-cases/create-session.usecase';
import { ListSessionsByRoomUseCase } from '../application/use-cases/list-sessions-by-room.usecase';

@Module({
  imports: [PrismaModule],
  controllers: [CinemasController, RoomsController, SessionsController],
  providers: [

    //
    {
      provide: 'CinemaRepository',
      useFactory: (prisma: PrismaService) => new PrismaCinemaRepository(prisma),
      inject: [PrismaService],
    },

    //
    {
      provide: CreateCinemaUseCase,
      useFactory: (repo) => new CreateCinemaUseCase(repo),
      inject: ['CinemaRepository'],
    },

    {
      provide: ListCinemasUseCase,
      useFactory: (repo) => new ListCinemasUseCase(repo),
      inject: ['CinemaRepository'],
    },

    //
    {
      provide: 'RoomRepository',
      useFactory: (prisma: PrismaService) => new PrismaRoomRepository(prisma),
      inject: [PrismaService],
    },

    //
    {
      provide: CreateRoomUseCase,
      useFactory: (repo) => new CreateRoomUseCase(repo),
      inject: ['RoomRepository'],
    },


    {
      provide: ListRoomsByCinemaUseCase,
      useFactory: (repo) => new ListRoomsByCinemaUseCase(repo),
      inject: ['RoomRepository'],
    },

    {
      provide: 'SessionRepository',
      useFactory: (prisma: PrismaService) => new PrismaSessionRepository(prisma),
      inject: [PrismaService],
    },
    {
      provide: CreateSessionUseCase,
      useFactory: (repo) => new CreateSessionUseCase(repo),
      inject: ['SessionRepository'],
    },
    {
      provide: ListSessionsByRoomUseCase,
     useFactory: (repo) => new ListSessionsByRoomUseCase(repo),
      inject: ['SessionRepository'],
    },
    
  ],
})
export class PresentationModule {}
