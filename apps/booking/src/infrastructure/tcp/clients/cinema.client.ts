import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

export type CinemaSession = {
  id: string;
  roomId: string;
  filmId: string;
  startsAt: string;
  endsAt: string;
};

export type CinemaRoom = {
  id: string;
  name: string;
  capacity: number;
  cinemaId: string;
};

export class CinemaClient {
  constructor(private readonly client: ClientProxy) {}

  getSessionById(id: string): Promise<CinemaSession | null> {
    return firstValueFrom(this.client.send('cinema.getSessionById', { id }));
  }

  getRoomById(id: string): Promise<CinemaRoom | null> {
    return firstValueFrom(this.client.send('cinema.getRoomById', { id }));
  }
}
