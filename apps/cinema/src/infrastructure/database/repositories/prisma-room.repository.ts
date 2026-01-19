import { PrismaService } from '../prisma/prisma.service';
import { RoomRepository } from '../../../domain/repositories/room.repository';
import { Room } from '../../../domain/entities/room.entity';

export class PrismaRoomRepository implements RoomRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: { id: string; name: string; capacity: number; cinemaId: string }): Promise<Room> {
    const created = await this.prisma.room.create({ data });
    return new Room(created.id, created.name, created.capacity, created.cinemaId);
  }

  async findByCinemaId(cinemaId: string): Promise<Room[]> {
    const list = await this.prisma.room.findMany({
    where: { cinemaId },
    orderBy: { createdAt: 'desc' },
  });

    return list.map(
      (r) => new Room(r.id, r.name, r.capacity, r.cinemaId),
    );
  }
}
