import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { CreateSessionDto } from '../dto/create-session.dto';
import { CreateSessionUseCase } from '../../application/use-cases/create-session.usecase';
import { ListSessionsByRoomUseCase } from '../../application/use-cases/list-sessions-by-room.usecase';

@Controller('api/rooms')
export class SessionsController {
  constructor(
    private readonly createSession: CreateSessionUseCase,
    private readonly listSessionsByRoom: ListSessionsByRoomUseCase,
  ) {}

  @Post(':roomId/sessions')
  create(@Param('roomId') roomId: string, @Body() dto: CreateSessionDto) {
    return this.createSession.execute({
      roomId,
      filmId: dto.filmId,
      startsAt: dto.startsAt,
      endsAt: dto.endsAt,
    });
  }

  @Get(':roomId/sessions')
  list(@Param('roomId') roomId: string) {
    return this.listSessionsByRoom.execute(roomId);
  }
}
