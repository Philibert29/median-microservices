import { randomUUID } from 'crypto';
import { BookingRepository } from '../../domain/repositories/booking.repository';

export type CinemaClientPort = {
  getSessionById(id: string): Promise<{ id: string; roomId: string } | null>;
  getRoomById(id: string): Promise<{ id: string; capacity: number } | null>;
};

export class CreateBookingUseCase {
  constructor(
    private readonly bookingRepo: BookingRepository,
    private readonly cinemaClient: CinemaClientPort,
  ) {}

  async execute(input: { sessionId: string; userId?: string; seats: number }) {
    const sessionId = input.sessionId?.trim();
    if (!sessionId) throw new Error('sessionId required');

    if (!Number.isInteger(input.seats) || input.seats <= 0) {
      throw new Error('seats must be a positive integer');
    }

    // 1) check session
    const session = await this.cinemaClient.getSessionById(sessionId);
    if (!session) throw new Error('Session not found');

    // 2) get room capacity
    const room = await this.cinemaClient.getRoomById(session.roomId);
    if (!room) throw new Error('Room not found');

    // 3) compute already booked seats (CONFIRMED)
    const alreadyBooked =
      await this.bookingRepo.countConfirmedSeatsBySessionId(sessionId);

    if (alreadyBooked + input.seats > room.capacity) {
      throw new Error('Not enough seats available');
    }

    // 4) create booking (CONFIRMED pour simplifier, pas de payment)
    return this.bookingRepo.create({
      id: randomUUID(),
      sessionId,
      userId: input.userId ?? null,
      seats: input.seats,
    });
  }
}
