import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { CreateFilmUseCase } from '../use-cases/create-film.use-case';

@Controller()
export class FilmController {
  constructor(private readonly createFilmUseCase: CreateFilmUseCase) {}

  @MessagePattern({ cmd: 'create_film' }) // Pattern Microservice
  create(@Payload() data: any) {
    return this.createFilmUseCase.execute(
      data.title, 
      data.synopsis, 
      data.director, 
      data.duration
    );
  }
}