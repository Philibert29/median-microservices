import { Cinema } from '../entities/cinema.entity';

export interface CinemaRepository {
  create(data: { id: string; name: string; city: string; address?: string }): Promise<Cinema>;
  findAll(): Promise<Cinema[]>;
}

