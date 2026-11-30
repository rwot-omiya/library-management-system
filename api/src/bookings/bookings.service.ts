import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { BookingStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBookingDto } from './dto/create-booking.dto';
import { UpdateBookingDto } from './dto/update-booking.dto';

@Injectable()
export class BookingsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: number, dto: CreateBookingDto) {
    const startTime = new Date(dto.startTime);
    const endTime = new Date(dto.endTime);
    if (endTime <= startTime) throw new ConflictException('End time must be after start time');

    const space = await this.prisma.space.findUnique({ where: { id: dto.spaceId } });
    if (!space || !space.active) throw new NotFoundException('Space not found or inactive');

    const conflict = await this.prisma.booking.findFirst({
      where: {
        spaceId: dto.spaceId,
        status: { not: BookingStatus.CANCELLED },
        startTime: { lt: endTime },
        endTime: { gt: startTime },
      },
    });
    if (conflict) throw new ConflictException('This space is already booked for the selected time');

    return this.prisma.booking.create({
      data: { userId, spaceId: dto.spaceId, startTime, endTime },
      include: { space: true, user: { select: { id: true, name: true, email: true } } },
    });
  }

  findAll() {
    return this.prisma.booking.findMany({
      orderBy: { startTime: 'asc' },
      include: { space: true, user: { select: { id: true, name: true, email: true } } },
    });
  }

  findMine(userId: number) {
    return this.prisma.booking.findMany({
      where: { userId },
      orderBy: { startTime: 'asc' },
      include: { space: true },
    });
  }

  async update(id: number, dto: UpdateBookingDto) {
    const booking = await this.prisma.booking.findUnique({ where: { id } });
    if (!booking) throw new NotFoundException('Booking not found');
    return this.prisma.booking.update({ where: { id }, data: { status: dto.status }, include: { space: true } });
  }
}
