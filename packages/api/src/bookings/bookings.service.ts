import { Injectable } from '@nestjs/common';
import { PrismaService } from '../common/prisma.service';

@Injectable()
export class BookingsService {
  constructor(private readonly prisma: PrismaService) {}

  list() {
    return this.prisma.client.booking.findMany({
      include: { user: true, provider: true, service: true, payment: true, review: true }
    });
  }
}
