import { Booking } from '../entities/booking.entity';

export interface BookingRepository {
  create(data: { id: string; sessionId: string; userId?: string | null; seats: number }): Promise<Booking>;
  findAll(): Promise<Booking[]>;
  countConfirmedSeatsBySessionId(sessionId: string): Promise<number>;

}
