import { Controller, Post, Body, Get, Param, ParseIntPipe, Delete, Patch } from '@nestjs/common';
import { SalePaymentService } from './sale-payments.service';
import { CreateSalePaymentDto } from './dto/create-sale-payment.dto';
import { UpdateSalePaymentDto } from './dto/update-sale-payment.dto';
import { SalePayment } from './sale-payment.entity';

@Controller('sale-payments')
export class SalePaymentController {
  constructor(private readonly salePaymentService: SalePaymentService) {}

  @Get()
  getSalePayments(): Promise<SalePayment[]> {
    return this.salePaymentService.getSalePayments();
  }

  @Get(':id')
  getSalePayment(@Param('id', ParseIntPipe) id: number) {
    return this.salePaymentService.getSalePayment(id);
  }

  @Post()
  createSalePayment(@Body() newPayment: CreateSalePaymentDto) {
    return this.salePaymentService.createSalePayment(newPayment);
  }

  @Delete(':id')
  deleteSalePayment(@Param('id', ParseIntPipe) id: number) {
    return this.salePaymentService.deleteSalePayment(id);
  }

  @Patch(':id')
  updateSalePayment(@Param('id', ParseIntPipe) id: number, @Body() payment: UpdateSalePaymentDto) {
    return this.salePaymentService.updateSalePayment(id, payment);
  }
}