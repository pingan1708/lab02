
export class CreateBookingDto {
  id: number;
  room: string;
  bookedBy: string;
  date: string;
  startHour: number;
  hours: number;
}
