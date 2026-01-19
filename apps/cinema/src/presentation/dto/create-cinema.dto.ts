import { ApiProperty } from '@nestjs/swagger';

export class CreateCinemaDto {
  @ApiProperty({ example: 'UGC Ciné Cité' })
  name: string;

  @ApiProperty({ example: 'Paris' })
  city: string;

  @ApiProperty({ example: '10 rue Exemple', required: false })
  address?: string;
}
