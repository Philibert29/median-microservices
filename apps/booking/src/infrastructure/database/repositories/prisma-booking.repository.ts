import { PrismaService } from '../prisma/prisma.service';
import { BookingRepository } from '../../../domain/repositories/booking.repository';
import { Booking } from '../../../domain/entities/booking.entity';

export class PrismaBookingRepository implements BookingRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: { id: string; sessionId: string; userId?: string | null; seats: number }): Promise<Booking> {
    const created = await this.prisma.booking.create({
      data: {
        id: data.id,
        sessionId: data.sessionId,
        userId: data.userId ?? null,
        seats: data.seats,
        status: 'CONFIRMED',
      },
    });

    return new Booking(
      created.id,
      created.sessionId,
      created.userId ?? null,
      created.seats,
      created.status,
      created.createdAt,
      created.updatedAt,
    );
  }

  async findAll(): Promise<Booking[]> {
    const list = await this.prisma.booking.findMany({ orderBy: { createdAt: 'desc' } });
    return list.map(
      (b) => new Booking(b.id, b.sessionId, b.userId ?? null, b.seats, b.status, b.createdAt, b.updatedAt),
    );
  }

        async countConfirmedSeatsBySessionId(sessionId: string): Promise<number> {
            const result = await this.prisma.booking.aggregate({
             where: { sessionId, status: 'CONFIRMED' },
             _sum: { seats: true },
            });
         return result._sum.seats ?? 0;
        }
}



