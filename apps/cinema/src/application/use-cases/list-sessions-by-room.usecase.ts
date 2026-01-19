import { SessionRepository } from '../../domain/repositories/session.repository';

export class ListSessionsByRoomUseCase {
  constructor(private readonly sessionRepo: SessionRepository) {}

  async execute(roomId: string) {
    if (!roomId) throw new Error('roomId required');
    return this.sessionRepo.findByRoomId(roomId);
  }
}
