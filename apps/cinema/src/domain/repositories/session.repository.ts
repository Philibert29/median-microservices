import { Session } from '../entities/session.entity';

export interface SessionRepository {
  create(data: {
    id: string;
    roomId: string;
    filmId: string;
    startsAt: Date;
    endsAt: Date;
  }): Promise<Session>;

  findByRoomId(roomId: string): Promise<Session[]>;
}
