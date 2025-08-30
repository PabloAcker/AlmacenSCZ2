import { Controller, Post, Body, Get, Param, ParseIntPipe, Delete, Patch } from '@nestjs/common';
import { PurchaseItemService } from './purchase-items.service';
import { CreatePurchaseItemDto } from './dto/create-purchase-item.dto';
import { UpdatePurchaseItemDto } from './dto/update-purchase-item.dto';
import { PurchaseItem } from './purchase-item.entity';

@Controller('purchase-items')
export class PurchaseItemController {
  constructor(private readonly purchaseItemService: PurchaseItemService) {}

  @Get()
  getPurchaseItems(): Promise<PurchaseItem[]> {
    return this.purchaseItemService.getPurchaseItems();
  }

  @Get(':id')
  getPurchaseItem(@Param('id', ParseIntPipe) id: number) {
    return this.purchaseItemService.getPurchaseItem(id);
  }

  @Post()
  createPurchaseItem(@Body() newItem: CreatePurchaseItemDto) {
    return this.purchaseItemService.createPurchaseItem(newItem);
  }

  @Delete(':id')
  deletePurchaseItem(@Param('id', ParseIntPipe) id: number) {
    return this.purchaseItemService.deletePurchaseItem(id);
  }

  @Patch(':id')
  updatePurchaseItem(@Param('id', ParseIntPipe) id: number, @Body() item: UpdatePurchaseItemDto) {
    return this.purchaseItemService.updatePurchaseItem(id, item);
  }
}