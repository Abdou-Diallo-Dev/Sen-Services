import { Controller, Get, Query } from '@nestjs/common';
import { PaymentsService } from './payments.service';

@Controller('payments')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Get()
  list() {
    return this.paymentsService.list();
  }

  @Get('commission')
  commission(@Query('amount') amount = '0') {
    return this.paymentsService.commission(0.12, Number(amount));
  }
}
