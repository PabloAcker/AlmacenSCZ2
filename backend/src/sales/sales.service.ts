import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Sale } from './sale.entity';
import { CreateSaleDto } from './dto/create-sale.dto';
import { UpdateSaleDto } from './dto/update-sale.dto';
import { CreateSaleSPDto } from './dto/create-sale-sp.dto';

@Injectable()
export class SaleService {
  constructor(
    @InjectRepository(Sale)
    private readonly saleRepository: Repository<Sale>,
  ) {}

  async createSale(sale: CreateSaleDto) {
    const newSale = this.saleRepository.create(sale);
    return this.saleRepository.save(newSale);
  }

  getSales() {
    return this.saleRepository.find({ relations: ['client', 'discount', 'user', 'saleItems', 'salePayments'] });
  }

  async getSale(id: number) {
    const saleFound = await this.saleRepository.findOne({
      where: { id },
      relations: ['client', 'discount', 'user', 'saleItems', 'salePayments'],
    });

    if (!saleFound) {
      throw new HttpException('Venta no encontrada', HttpStatus.NOT_FOUND);
    }

    return saleFound;
  }

  async deleteSale(id: number) {
    const saleFound = await this.saleRepository.findOne({ where: { id } });

    if (!saleFound) {
      throw new HttpException('Venta no encontrada', HttpStatus.NOT_FOUND);
    }

    return this.saleRepository.delete({ id });
  }

  async updateSale(id: number, sale: UpdateSaleDto) {
    const saleFound = await this.saleRepository.findOne({ where: { id } });

    if (!saleFound) {
      throw new HttpException('Venta no encontrada', HttpStatus.NOT_FOUND);
    }

    const updateSale = Object.assign(saleFound, sale);
    return this.saleRepository.save(updateSale);
  }

  async makeSaleWithSP(data: CreateSaleSPDto) {
  const {
    user_id,
    client_nit,
    client_name,
    discount_id,
    total,
    saleItems,
    payments,
  } = data;

  const result = await this.saleRepository.query(
    `SELECT make_sale($1, $2, $3, $4, $5, $6::json, $7::json)`,
    [
      user_id,
      client_nit ?? null,
      client_name ?? null,
      discount_id ?? null,
      total,
      JSON.stringify(saleItems),
      JSON.stringify(payments),
    ]
  );

  return { sale_id: result[0].make_sale };
}

}