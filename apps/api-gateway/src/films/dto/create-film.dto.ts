import { ApiProperty } from '@nestjs/swagger';

export class CreateFilmDto {
  @ApiProperty({ example: 'Inception', description: 'Titre du film' })
  title: string;

  @ApiProperty({ example: 'Du rêve dans du rêve...', description: 'Synopsis complet' })
  synopsis: string;

  @ApiProperty({ example: 'Christopher Nolan', description: 'Réalisateur' })
  director: string;

  @ApiProperty({ example: 148, description: 'Durée en minutes' })
  duration: number;
}