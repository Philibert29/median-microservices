import { Controller } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';

@Controller()
export class ApiGatewayController {
  
  // C'est ici que la magie opère ! 🪄
  @EventPattern('film_created')
  handleFilmCreated(@Payload() data: any) {
    console.log('⚡ EVENT REÇU - NOUVEAU FILM :', data.title);
    // Ici tu pourrais envoyer un email, mettre à jour un cache, etc.
  }
}