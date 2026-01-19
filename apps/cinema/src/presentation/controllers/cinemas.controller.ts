import { Body, Controller, Get, Post } from '@nestjs/common';
import { CreateCinemaDto } from '../dto/create-cinema.dto';
import { CreateCinemaUseCase } from '../../application/use-cases/create-cinema.usecase';
import { ListCinemasUseCase } from '../../application/use-cases/list-cinemas.usecase';

@Controller('api/cinemas')
export class CinemasController {
  constructor(
    private readonly createCinema: CreateCinemaUseCase,
    private readonly listCinemas: ListCinemasUseCase,
  ) {}

  @Post()
  create(@Body() dto: CreateCinemaDto) {
    return this.createCinema.execute(dto);
  }

  @Get()
  list() {
    return this.listCinemas.execute();
  }
}
