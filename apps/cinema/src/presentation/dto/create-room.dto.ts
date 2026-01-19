import { ApiProperty } from '@nestjs/swagger';

export class CreateRoomDto {
  @ApiProperty({ example: 'Salle 1' })
  name: string;

  @ApiProperty({ example: 200 })
  capacity: number;
}
