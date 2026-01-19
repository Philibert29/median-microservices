import { randomUUID } from 'crypto';
import { SessionRepository } from '../../domain/repositories/session.repository';

export class CreateSessionUseCase {
  constructor(private readonly sessionRepo: SessionRepository) {}

  async execute(input: {
    roomId: string;
    filmId: string;
    startsAt: string; // on reçoit en string ISO depuis l’API
    endsAt: string;
  }) {
    if (!input.roomId) throw new Error('roomId required');
    if (!input.filmId?.trim()) throw new Error('filmId required');

    const starts = new Date(input.startsAt);
    const ends = new Date(input.endsAt);

    if (isNaN(starts.getTime()) || isNaN(ends.getTime())) {
      throw new Error('startsAt/endsAt must be valid ISO dates');
    }
    if (ends <= starts) {
      throw new Error('endsAt must be after startsAt');
    }

    return this.sessionRepo.create({
      id: randomUUID(),
      roomId: input.roomId,
      filmId: input.filmId.trim(),
      startsAt: starts,
      endsAt: ends,
    });
  }
}
