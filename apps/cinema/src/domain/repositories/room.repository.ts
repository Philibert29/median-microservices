import { Room } from '../entities/room.entity';

export interface RoomRepository {
  create(data: { id: string; name: string; capacity: number; cinemaId: string }): Promise<Room>;
  findByCinemaId(cinemaId: string): Promise<Room[]>;
}
