import { randomUUID } from 'crypto';
import { RoomRepository } from '../../domain/repositories/room.repository';

export class CreateRoomUseCase {
  constructor(private readonly roomRepo: RoomRepository) {}

  async execute(input: { cinemaId: string; name: string; capacity: number }) {
    if (!input.cinemaId) throw new Error('cinemaId required');
    if (!input.name?.trim()) throw new Error('name required');
    if (!Number.isInteger(input.capacity) || input.capacity <= 0) {
      throw new Error('capacity must be a positive integer');
    }

    return this.roomRepo.create({
      id: randomUUID(),
      cinemaId: input.cinemaId,
      name: input.name.trim(),
      capacity: input.capacity,
    });
  }
}
