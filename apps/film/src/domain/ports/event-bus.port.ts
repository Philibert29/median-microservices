export abstract class IEventBus {
  // On publie un événement avec un nom (topic) et des données
  abstract publish(topic: string, data: any): Promise<void>;
}