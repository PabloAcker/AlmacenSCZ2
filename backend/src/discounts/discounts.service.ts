import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Discount } from './discount.entity';
import { CreateDiscountDto } from './dto/create-discount.dto';
import { UpdateDiscountDto } from './dto/update-discount.dto';

@Injectable()
export class DiscountService {
  constructor(
    @InjectRepository(Discount)
    private readonly discountRepository: Repository<Discount>,
  ) {}

  async createDiscount(discount: CreateDiscountDto) {
    const newDiscount = this.discountRepository.create(discount);
    return this.discountRepository.save(newDiscount);
  }

  getDiscounts() {
    return this.discountRepository.find();
  }

  async getDiscount(id: number) {
    const discountFound = await this.discountRepository.findOne({ where: { id } });

    if (!discountFound) {
      throw new HttpException('Descuento no encontrado', HttpStatus.NOT_FOUND);
    }

    return discountFound;
  }

  async deleteDiscount(id: number) {
    const discountFound = await this.discountRepository.findOne({ where: { id } });

    if (!discountFound) {
      throw new HttpException('Descuento no encontrado', HttpStatus.NOT_FOUND);
    }

    return this.discountRepository.delete({ id });
  }

  async updateDiscount(id: number, discount: UpdateDiscountDto) {
    const discountFound = await this.discountRepository.findOne({ where: { id } });

    if (!discountFound) {
      throw new HttpException('Descuento no encontrado', HttpStatus.NOT_FOUND);
    }

    const updateDiscount = Object.assign(discountFound, discount);
    return this.discountRepository.save(updateDiscount);
  }
}