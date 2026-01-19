import { Body, Controller, Inject, Post } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger'; // <--- Imports
import { CreateFilmDto } from './dto/create-film.dto';

@ApiTags('Films') // Crée la section dans Swagger
@Controller('films')
export class FilmsController {
  constructor(@Inject('FILM_SERVICE') private readonly filmClient: ClientProxy) {}

  @Post()
  @ApiOperation({ summary: 'Créer un nouveau film' })
  @ApiResponse({ status: 201, description: 'Le film a été créé avec succès.' })
  @ApiResponse({ status: 409, description: 'Le film existe déjà.' })
  createFilm(@Body() createFilmDto: CreateFilmDto) { // Utilise le DTO ici
    // NestJS convertit automatiquement le DTO en objet JSON pour l'envoi TCP
    return this.filmClient.send({ cmd: 'create_film' }, createFilmDto);
  }

  // ... ton EventPattern reste inchangé (Swagger ne voit pas les Events)
}