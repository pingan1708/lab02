
import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import { bookings, Booking } from './bookings.data.js';
import { CreateBookingDto } from './dto/create-booking.dto.js';
import { UpdateBookingDto } from './dto/update-booking.dto.js';

@Injectable()
export class BookingsService {

  private bookings: Booking[] = bookings;

  // ตรวจสอบข้อมูล
  validate(data: any) {

    // ตรวจสอบห้องประชุม
    if (data.room !== undefined) {
      if (
        !['R301', 'R302', 'R401', 'R402'].includes(data.room)
      ) {
        throw new BadRequestException('Invalid room');
      }
    }

    // ตรวจสอบชื่อผู้จอง
    if (data.bookedBy !== undefined) {
      if (
        typeof data.bookedBy !== 'string' ||
        data.bookedBy.length < 1 ||
        data.bookedBy.length > 80
      ) {
        throw new BadRequestException('Invalid bookedBy');
      }
    }

    // ตรวจสอบรูปแบบวันที่ YYYY-MM-DD
    if (data.date !== undefined) {
      if (typeof data.date !== 'string') {
        throw new BadRequestException('Invalid date');
      }

      const datePattern = /^\d{4}-\d{2}-\d{2}$/;

      if (!datePattern.test(data.date)) {
        throw new BadRequestException('Invalid date format');
      }

      // ตรวจสอบว่าวันที่มีอยู่จริง
      const date = new Date(data.date + 'T00:00:00.000Z');

      if (date.toISOString().slice(0, 10) !== data.date) {
        throw new BadRequestException('Invalid date');
      }
    }

    // ตรวจสอบเวลาเริ่มต้น
    if (data.startHour !== undefined) {
      if (
        !Number.isInteger(data.startHour) ||
        data.startHour < 8 ||
        data.startHour > 18
      ) {
        throw new BadRequestException('Invalid startHour');
      }
    }

    // ตรวจสอบจำนวนชั่วโมง
    if (data.hours !== undefined) {
      if (
        !Number.isInteger(data.hours) ||
        data.hours < 1 ||
        data.hours > 4
      ) {
        throw new BadRequestException('Invalid hours');
      }
    }
  }

  // แสดงข้อมูลทั้งหมดและกรองข้อมูล
  findAll(room?: string, date?: string) {
    return this.bookings.filter((item) => {
      return (
        (room === undefined || item.room === room) &&
        (date === undefined || item.date === date)
      );
    });
  }

  // ค้นหาตาม ID
  findOne(id: number) {
    const booking = this.bookings.find(
      (item) => item.id === id,
    );

    if (!booking) {
      throw new NotFoundException('Booking not found');
    }

    return booking;
  }

  // ค้นหาจากชื่อผู้จอง
  // ไม่สนใจตัวพิมพ์เล็กใหญ่
  search(q: string) {
    const keyword = q.toLowerCase();

    return this.bookings.filter((item) =>
      item.bookedBy.toLowerCase().includes(keyword),
    );
  }

  // เพิ่มรายการจอง
  create(data: CreateBookingDto) {

    // ตรวจสอบว่ากรอกข้อมูลครบ
    if (
      data.id === undefined ||
      data.room === undefined ||
      data.bookedBy === undefined ||
      data.date === undefined ||
      data.startHour === undefined ||
      data.hours === undefined
    ) {
      throw new BadRequestException('All fields are required');
    }

    // ตรวจสอบข้อมูล
    this.validate(data);

    // ตรวจสอบ ID
    if (!Number.isInteger(data.id) || data.id < 1) {
      throw new BadRequestException('Invalid id');
    }

    // ตรวจสอบ ID ซ้ำ
    if (this.bookings.some((item) => item.id === data.id)) {
      throw new BadRequestException('ID already exists');
    }

    const newBooking: Booking = { ...data };

    this.bookings.push(newBooking);

    return newBooking;
  }

  // แก้ไขรายการจอง
  update(id: number, data: UpdateBookingDto) {

    const booking = this.findOne(id);

    // ไม่อนุญาตให้แก้ไข ID
    if (data.id !== undefined) {
      throw new BadRequestException('Cannot change id');
    }

    // ตรวจสอบข้อมูล
    this.validate(data);

    Object.assign(booking, data);

    return booking;
  }

  // ลบรายการจอง
  remove(id: number) {

    const booking = this.findOne(id);

    this.bookings = this.bookings.filter(
      (item) => item.id !== id,
    );

    return {
      message: 'Deleted successfully',
      booking,
    };
  }
}
