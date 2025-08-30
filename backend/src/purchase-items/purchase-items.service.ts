import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PurchaseItem } from './purchase-item.entity';
import { CreatePurchaseItemDto } from './dto/create-purchase-item.dto';
import { UpdatePurchaseItemDto } from './dto/update-purchase-item.dto';

@Injectable()
export class PurchaseItemService {
  constructor(
    @InjectRepository(PurchaseItem)
    private readonly purchaseItemRepository: Repository<PurchaseItem>,
  ) {}

  async createPurchaseItem(item: CreatePurchaseItemDto) {
    const newItem = this.purchaseItemRepository.create(item);
    return this.purchaseItemRepository.save(newItem);
  }

  getPurchaseItems() {
    return this.purchaseItemRepository.find({ relations: ['purchase', 'product'] });
  }

  async getPurchaseItem(id: number) {
    const itemFound = await this.purchaseItemRepository.findOne({
      where: { id },
      relations: ['purchase', 'product'],
    });

    if (!itemFound) {
      throw new HttpException('Ítem de compra no encontrado', HttpStatus.NOT_FOUND);
    }

    return itemFound;
  }

  async deletePurchaseItem(id: number) {
    const itemFound = await this.purchaseItemRepository.findOne({ where: { id } });

    if (!itemFound) {
      throw new HttpException('Ítem de compra no encontrado', HttpStatus.NOT_FOUND);
    }

    return this.purchaseItemRepository.delete({ id });
  }

  async updatePurchaseItem(id: number, item: UpdatePurchaseItemDto) {
    const itemFound = await this.purchaseItemRepository.findOne({ where: { id } });

    if (!itemFound) {
      throw new HttpException('Ítem de compra no encontrado', HttpStatus.NOT_FOUND);
    }

    const updateItem = Object.assign(itemFound, item);
    return this.purchaseItemRepository.save(updateItem);
  }
}