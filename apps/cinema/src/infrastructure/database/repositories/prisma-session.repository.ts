import { PrismaService } from '../prisma/prisma.service';
import { SessionRepository } from '../../../domain/repositories/session.repository';
import { Session } from '../../../domain/entities/session.entity';

export class PrismaSessionRepository implements SessionRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: {
    id: string;
    roomId: string;
    filmId: string;
    startsAt: Date;
    endsAt: Date;
  }): Promise<Session> {
    const created = await this.prisma.session.create({ data });
    return new Session(
      created.id,
      created.roomId,
      created.filmId,
      created.startsAt,
      created.endsAt,
    );
  }

  async findByRoomId(roomId: string): Promise<Session[]> {
    const list = await this.prisma.session.findMany({
      where: { roomId },
      orderBy: { startsAt: 'asc' },
    });

    return list.map(
      (s) => new Session(s.id, s.roomId, s.filmId, s.startsAt, s.endsAt),
    );
  }
}
