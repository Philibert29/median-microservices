import { Injectable } from '@nestjs/common';
import { IFilmRepository } from '../domain/repositories/film-repository.interface';
import { Film } from '../domain/entities/film.entity';
import { IEventBus } from '../domain/ports/event-bus.port'; // Import du port

@Injectable()
export class CreateFilmUseCase {
  constructor(
    private readonly filmRepository: IFilmRepository,
    private readonly eventBus: IEventBus, // <--- Injection du Bus
  ) {}

  async execute(title: string, synopsis: string, director: string, duration: number): Promise<Film> {
    // 1. Création en BDD
    const newFilm = await this.filmRepository.create({
      title,
      synopsis,
      director,
      duration,
      releaseDate: new Date(),
    });

    // 2. Émission de l'événement (Clean Archi : le UseCase ne sait pas que c'est du TCP/Redis)
    await this.eventBus.publish('film_created', {
      id: newFilm.id,
      title: newFilm.title,
      timestamp: new Date(),
    });

    return newFilm;
  }
}