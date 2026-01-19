import { RoomRepository } from '../../domain/repositories/room.repository';

export class ListRoomsByCinemaUseCase {
  constructor(private readonly roomRepo: RoomRepository) {}

  async execute(cinemaId: string) {
    if (!cinemaId) throw new Error('cinemaId required');
    return this.roomRepo.findByCinemaId(cinemaId);
  }
}
