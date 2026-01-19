import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { CreateRoomDto } from '../dto/create-room.dto';
import { CreateRoomUseCase } from '../../application/use-cases/create-room.usecase';
import { ListRoomsByCinemaUseCase } from '../../application/use-cases/list-rooms-by-cinema.usecase';

@Controller('api/cinemas')
export class RoomsController {
  constructor(
    private readonly createRoom: CreateRoomUseCase,
    private readonly listRoomsByCinema: ListRoomsByCinemaUseCase,
  ) {}

  @Post(':cinemaId/rooms')
  create(@Param('cinemaId') cinemaId: string, @Body() dto: CreateRoomDto) {
    return this.createRoom.execute({
      cinemaId,
      name: dto.name,
      capacity: dto.capacity,
    });
  }

  @Get(':cinemaId/rooms')
  list(@Param('cinemaId') cinemaId: string) {
    return this.listRoomsByCinema.execute(cinemaId);
  }
}
