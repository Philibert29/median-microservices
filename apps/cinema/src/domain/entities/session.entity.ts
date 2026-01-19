export class Session {
  constructor(
    public readonly id: string,
    public roomId: string,
    public filmId: string,
    public startsAt: Date,
    public endsAt: Date,
  ) {}
}