import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SaleItem } from './sale-item.entity';
import { CreateSaleItemDto } from './dto/create-sale-item.dto';
import { UpdateSaleItemDto } from './dto/update-sale-item.dto';

@Injectable()
export class SaleItemService {
  constructor(
    @InjectRepository(SaleItem)
    private readonly saleItemRepository: Repository<SaleItem>,
  ) {}

  async createSaleItem(saleItem: CreateSaleItemDto) {
    const newSaleItem = this.saleItemRepository.create(saleItem);
    return this.saleItemRepository.save(newSaleItem);
  }

  getSaleItems() {
    return this.saleItemRepository.find({ relations: ['sale', 'product'] });
  }

  async getSaleItem(id: number) {
    const saleItemFound = await this.saleItemRepository.findOne({
      where: { id },
      relations: ['sale', 'product'],
    });

    if (!saleItemFound) {
      throw new HttpException('Ítem de venta no encontrado', HttpStatus.NOT_FOUND);
    }

    return saleItemFound;
  }

  async deleteSaleItem(id: number) {
    const saleItemFound = await this.saleItemRepository.findOne({ where: { id } });

    if (!saleItemFound) {
      throw new HttpException('Ítem de venta no encontrado', HttpStatus.NOT_FOUND);
    }

    return this.saleItemRepository.delete({ id });
  }

  async updateSaleItem(id: number, saleItem: UpdateSaleItemDto) {
    const saleItemFound = await this.saleItemRepository.findOne({ where: { id } });

    if (!saleItemFound) {
      throw new HttpException('Ítem de venta no encontrado', HttpStatus.NOT_FOUND);
    }

    const updateSaleItem = Object.assign(saleItemFound, saleItem);
    return this.saleItemRepository.save(updateSaleItem);
  }

  async getItemsFromView(sale_id: number) {
    return this.saleItemRepository.query(
      'SELECT product, quantity FROM sale_items_view WHERE sale_id = $1',
      [sale_id],
    );
  }

}