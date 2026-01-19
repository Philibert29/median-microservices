import { ApiProperty } from '@nestjs/swagger';

export class CreateSessionDto {
  @ApiProperty({ example: 'film-uuid-or-id-from-film-service' })
  filmId: string;

  @ApiProperty({ example: '2025-12-18T18:00:00.000Z' })
  startsAt: string;

  @ApiProperty({ example: '2025-12-18T20:00:00.000Z' })
  endsAt: string;
}
