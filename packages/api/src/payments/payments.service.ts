import { Injectable } from '@nestjs/common';
import { PrismaService } from '../common/prisma.service';

@Injectable()
export class PaymentsService {
  constructor(private readonly prisma: PrismaService) {}

  list() {
    return this.prisma.client.payment.findMany({ include: { booking: true } });
  }

  commission(rate = 0.12, amount = 0) {
    return { platformCommission: amount * rate, providerNet: amount * (1 - rate) };
  }
}
