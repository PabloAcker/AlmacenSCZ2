import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SalePayment } from './sale-payment.entity';
import { CreateSalePaymentDto } from './dto/create-sale-payment.dto';
import { UpdateSalePaymentDto } from './dto/update-sale-payment.dto';

@Injectable()
export class SalePaymentService {
  constructor(
    @InjectRepository(SalePayment)
    private readonly salePaymentRepository: Repository<SalePayment>,
  ) {}

  async createSalePayment(payment: CreateSalePaymentDto) {
    const newPayment = this.salePaymentRepository.create(payment);
    return this.salePaymentRepository.save(newPayment);
  }

  getSalePayments() {
    return this.salePaymentRepository.find({ relations: ['sale'] });
  }

  async getSalePayment(id: number) {
    const paymentFound = await this.salePaymentRepository.findOne({
      where: { id },
      relations: ['sale'],
    });

    if (!paymentFound) {
      throw new HttpException('Pago de venta no encontrado', HttpStatus.NOT_FOUND);
    }

    return paymentFound;
  }

  async deleteSalePayment(id: number) {
    const paymentFound = await this.salePaymentRepository.findOne({ where: { id } });

    if (!paymentFound) {
      throw new HttpException('Pago de venta no encontrado', HttpStatus.NOT_FOUND);
    }

    return this.salePaymentRepository.delete({ id });
  }

  async updateSalePayment(id: number, payment: UpdateSalePaymentDto) {
    const paymentFound = await this.salePaymentRepository.findOne({ where: { id } });

    if (!paymentFound) {
      throw new HttpException('Pago de venta no encontrado', HttpStatus.NOT_FOUND);
    }

    const updatePayment = Object.assign(paymentFound, payment);
    return this.salePaymentRepository.save(updatePayment);
  }
}