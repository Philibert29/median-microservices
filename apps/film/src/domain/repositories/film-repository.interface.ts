import { Film } from '../entities/film.entity';

export abstract class IFilmRepository {
  abstract create(film: Omit<Film, 'id' | 'createdAt' | 'updatedAt'>): Promise<Film>;
  abstract findAll(): Promise<Film[]>;
}