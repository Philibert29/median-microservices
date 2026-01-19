import { Body, Controller, Get, Post, Inject  } from '@nestjs/common';
import { CreateBookingDto } from '../dto/create-booking.dto';
import { CreateBookingUseCase } from '../../application/use-cases/create-booking.usecase';
import { BookingRepository } from '../../domain/repositories/booking.repository';

@Controller('api/bookings')
export class BookingsController {
    
    constructor(
        private readonly createBooking: CreateBookingUseCase,
        @Inject('BookingRepository') private readonly bookingRepo: any,
    ) {}

  @Post()
  create(@Body() dto: CreateBookingDto) {
    return this.createBooking.execute(dto);
  }

  @Get()
  list() {
    return this.bookingRepo.findAll();
  }
}
