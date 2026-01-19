import { CinemaRepository } from '../../domain/repositories/cinema.repository';

export class ListCinemasUseCase {
  constructor(private readonly cinemaRepo: CinemaRepository) {}

  async execute() {
    return this.cinemaRepo.findAll();
  }
}
