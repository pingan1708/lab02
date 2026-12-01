
import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  ParseIntPipe,
  BadRequestException,
} from '@nestjs/common';

import { BookingsService } from './bookings.service.js';
import { CreateBookingDto } from './dto/create-booking.dto.js';
import { UpdateBookingDto } from './dto/update-booking.dto.js';

@Controller('v1/bookings')
export class BookingsController {

  constructor(
    private readonly bookingsService: BookingsService,
  ) {}

  // GET /v1/bookings
  @Get()
  findAll(
    @Query('room') room?: string,
    @Query('date') date?: string,
  ) {

    // ตรวจสอบ room
    const rooms = ['R301', 'R302', 'R401', 'R402'];

    if (room !== undefined && !rooms.includes(room)) {
      throw new BadRequestException('Invalid room');
    }

    // ตรวจสอบ date
    if (date !== undefined) {
      this.bookingsService.validate({ date });
    }

    return this.bookingsService.findAll(room, date);
  }

  // GET /v1/bookings/search?q=Somchai
  @Get('search')
  search(@Query('q') q: string) {

    if (!q || q.trim() === '') {
      throw new BadRequestException('Query q is required');
    }

    return this.bookingsService.search(q.trim());
  }

  // GET /v1/bookings/1
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {

    return this.bookingsService.findOne(id);
  }

  // POST /v1/bookings
  @Post()
  create(@Body() data: CreateBookingDto) {

    return this.bookingsService.create(data);
  }

  // PATCH /v1/bookings/1
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: UpdateBookingDto,
  ) {

    return this.bookingsService.update(id, data);
  }

  // DELETE /v1/bookings/1
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {

    return this.bookingsService.remove(id);
  }
}
