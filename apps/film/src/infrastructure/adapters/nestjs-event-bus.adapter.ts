import { Injectable, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { IEventBus } from '../../domain/ports/event-bus.port';

@Injectable()
export class NestjsEventBusAdapter implements IEventBus {
  constructor(
    // On injecte un ClientProxy qui sait parler aux autres services
    @Inject('EVENT_HUB') private readonly client: ClientProxy,
  ) {}

  async publish(topic: string, data: any): Promise<void> {
    // .emit() = C'est un Event (pas de réponse attendue)
    // .send() = C'est une Commande (réponse attendue)
    this.client.emit(topic, data); 
  }
}