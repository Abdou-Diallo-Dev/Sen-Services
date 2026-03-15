import { Injectable } from '@nestjs/common';
import { PrismaService } from '../common/prisma.service';

@Injectable()
export class ReviewsService {
  constructor(private readonly prisma: PrismaService) {}

  list() {
    return this.prisma.client.review.findMany({ include: { booking: true } });
  }
}
