import { Module } from '@nestjs/common';
import { PrismaModule } from '../infrastructure/database/prisma/prisma.module';
import { PrismaService } from '../infrastructure/database/prisma/prisma.service';

import { BookingsController } from './controllers/bookings.controller';
import { PrismaBookingRepository } from '../infrastructure/database/repositories/prisma-booking.repository';
import { CreateBookingUseCase } from '../application/use-cases/create-booking.usecase';

import { ClientsModule, Transport } from '@nestjs/microservices';
import { ConfigModule } from '@nestjs/config';

import { CinemaClient } from '../infrastructure/tcp/clients/cinema.client';
import { ClientProxy } from '@nestjs/microservices';


@Module({
  imports: [
    PrismaModule,
    ConfigModule.forRoot(),
    ClientsModule.register([
        {
        name: 'CINEMA_CLIENT',
        transport: Transport.TCP,
        options: {
            host: process.env.CINEMA_TCP_HOST || '127.0.0.1',
            port: Number(process.env.CINEMA_TCP_PORT || 4001),
        },
        },
    ]),
  ],

  controllers: [BookingsController],
  providers: [
    {
      provide: 'BookingRepository',
      useFactory: (prisma: PrismaService) => new PrismaBookingRepository(prisma),
      inject: [PrismaService],
    },
    {
     provide: CreateBookingUseCase,
     useFactory: (repo, cinemaClient) => new CreateBookingUseCase(repo, cinemaClient),
      inject: ['BookingRepository', 'CinemaClient'],
    },
    
    {
      provide: 'BookingRepoForController',
      useFactory: (repo) => repo,
      inject: ['BookingRepository'],
    },
    {
     provide: 'CinemaClient',
      useFactory: (client: ClientProxy) => new CinemaClient(client),
      inject: ['CINEMA_CLIENT'],
    },
  ],
})
export class PresentationModule {}
