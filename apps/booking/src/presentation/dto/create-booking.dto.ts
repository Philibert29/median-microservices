import { ApiProperty } from '@nestjs/swagger';

export class CreateBookingDto {
  @ApiProperty({ example: 'session-uuid-from-cinema-service' })
  sessionId: string;

  @ApiProperty({ example: 2 })
  seats: number;

  @ApiProperty({ example: 'user-uuid-from-auth-service', required: false })
  userId?: string;
}
