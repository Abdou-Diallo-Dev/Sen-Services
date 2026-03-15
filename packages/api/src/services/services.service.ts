import { Injectable } from '@nestjs/common';
import { PrismaService } from '../common/prisma.service';

@Injectable()
export class ServicesService {
  constructor(private readonly prisma: PrismaService) {}

  categories() {
    return this.prisma.client.serviceCategory.findMany({ include: { services: true } });
  }

  list() {
    return this.prisma.client.service.findMany({ include: { provider: true, category: true } });
  }
}
