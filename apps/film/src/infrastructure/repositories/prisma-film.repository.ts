import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { IFilmRepository } from '../../domain/repositories/film-repository.interface';
import { Film } from '../../domain/entities/film.entity';

@Injectable()
export class PrismaFilmRepository implements IFilmRepository {
  constructor(private readonly prisma: PrismaService) {}

  // ...
async create(filmData: any): Promise<Film> {
  const prismaFilm = await this.prisma.film.create({
    data: {
      title: filmData.title,
      synopsis: filmData.synopsis,
      director: filmData.director,
      duration: filmData.duration,
      releaseDate: filmData.releaseDate,
    },
  });
  return this.toDomain(prismaFilm);
}

  async findAll(): Promise<Film[]> {
    const prismaFilms = await this.prisma.film.findMany();
    return prismaFilms.map((f) => this.toDomain(f));
  }

  // Mapper : Convertit le format BDD en format Entité Domaine
  private toDomain(prismaFilm: any): Film {
    return new Film(
      prismaFilm.id,
      prismaFilm.title,
      prismaFilm.synopsis,
      prismaFilm.director,
      prismaFilm.duration,
      prismaFilm.releaseDate,
      prismaFilm.createdAt,
      prismaFilm.updatedAt,
    );
  }
}