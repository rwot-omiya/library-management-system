import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { BorrowStatus, Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { UpdateBorrowRequestDto } from './dto/update-borrow-request.dto';
import { calculateFine } from './fine-calculator';

const DEFAULT_LOAN_DAYS = 14;
const FINE_RATE_PER_DAY = 1;

@Injectable()
export class BorrowRequestsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: number, dto: CreateBorrowRequestDto) {
    const book = await this.prisma.book.findUnique({ where: { id: dto.bookId } });
    if (!book) throw new NotFoundException('Book not found');
    if (!book.available) throw new ConflictException('This book is currently unavailable');

    const existingRequest = await this.prisma.borrowRequest.findFirst({
      where: {
        userId,
        bookId: dto.bookId,
        status: { in: [BorrowStatus.PENDING, BorrowStatus.APPROVED, BorrowStatus.BORROWED] },
      },
    });
    if (existingRequest) throw new ConflictException('You already have an active request for this book');

    const dueDate = dto.dueDate
      ? new Date(dto.dueDate)
      : new Date(Date.now() + DEFAULT_LOAN_DAYS * 24 * 60 * 60 * 1000);

    return this.prisma.borrowRequest.create({
      data: { userId, bookId: dto.bookId, dueDate },
      include: { book: true, user: { select: { id: true, name: true, email: true } } },
    });
  }

  findAll() {
    return this.prisma.borrowRequest.findMany({
      orderBy: { requestedAt: 'desc' },
      include: { book: true, user: { select: { id: true, name: true, email: true } } },
    });
  }

  findMine(userId: number) {
    return this.prisma.borrowRequest.findMany({
      where: { userId },
      orderBy: { requestedAt: 'desc' },
      include: { book: true },
    });
  }

  async update(id: number, dto: UpdateBorrowRequestDto) {
    const request = await this.prisma.borrowRequest.findUnique({ where: { id } });
    if (!request) throw new NotFoundException('Borrow request not found');

    const returnDate = dto.returnDate ? new Date(dto.returnDate) : new Date();
    const returned = dto.status === BorrowStatus.RETURNED;
    const data: Prisma.BorrowRequestUpdateInput = {
      status: dto.status,
      ...(returned
        ? { returnedAt: returnDate, fineAmount: calculateFine(request.dueDate, returnDate, FINE_RATE_PER_DAY) }
        : {}),
    };

    return this.prisma.$transaction(async (transaction) => {
      const updated = await transaction.borrowRequest.update({
        where: { id },
        data,
        include: { book: true, user: { select: { id: true, name: true, email: true } } },
      });
      if (returned) {
        await transaction.book.update({ where: { id: request.bookId }, data: { available: true } });
      } else if (dto.status === BorrowStatus.BORROWED) {
        await transaction.book.update({ where: { id: request.bookId }, data: { available: false } });
      }
      return updated;
    });
  }
}
