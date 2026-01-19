import { PrismaService } from '../prisma/prisma.service';
import { CinemaRepository } from '../../../domain/repositories/cinema.repository';
import { Cinema } from '../../../domain/entities/cinema.entity';

export class PrismaCinemaRepository implements CinemaRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: { id: string; name: string; city: string; address?: string }): Promise<Cinema> {
    const created = await this.prisma.cinema.create({ data });
    return new Cinema(created.id, created.name, created.city, created.address ?? undefined);
  }

  async findAll(): Promise<Cinema[]> {
    const list = await this.prisma.cinema.findMany({
    orderBy: { createdAt: 'desc' },
  });

    return list.map(
        (c) => new Cinema(c.id, c.name, c.city, c.address ?? undefined),
    );
  }
}