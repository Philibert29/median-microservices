export class Booking {
  constructor(
    public readonly id: string,
    public sessionId: string,
    public userId: string | null,
    public seats: number,
    public status: 'PENDING' | 'CONFIRMED' | 'CANCELLED',
    public createdAt?: Date,
    public updatedAt?: Date,
  ) {}
}
