import { randomUUID } from 'crypto';
import { CinemaRepository } from '../../domain/repositories/cinema.repository';

export class CreateCinemaUseCase {
  constructor(private readonly cinemaRepo: CinemaRepository) {}

  async execute(input: { name: string; city: string; address?: string }) {
    if (!input.name?.trim()) throw new Error('name required');
    if (!input.city?.trim()) throw new Error('city required');

    return this.cinemaRepo.create({
      id: randomUUID(),
      name: input.name.trim(),
      city: input.city.trim(),
      address: input.address?.trim(),
    });
  }
}
