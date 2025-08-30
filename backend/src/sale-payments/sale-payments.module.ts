import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SalePaymentController } from './sale-payments.controller';
import { SalePaymentService } from './sale-payments.service';
import { SalePayment } from './sale-payment.entity';

@Module({
  imports: [TypeOrmModule.forFeature([SalePayment])],
  controllers: [SalePaymentController],
  providers: [SalePaymentService],
})
export class SalePaymentModule {}