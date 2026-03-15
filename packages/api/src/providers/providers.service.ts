import { Injectable } from '@nestjs/common';
import { PrismaService } from '../common/prisma.service';

@Injectable()
export class ProvidersService {
  constructor(private readonly prisma: PrismaService) {}

  list() {
    return this.prisma.client.provider.findMany({ include: { user: true } });
  }

  pendingVerification() {
    return this.prisma.client.provider.findMany({ where: { verified: false } });
  }
}
