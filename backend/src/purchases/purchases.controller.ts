import { Controller, Post, Body, Get, Param, ParseIntPipe, Delete, Patch } from '@nestjs/common';
import { PurchaseService } from './purchases.service';
import { CreatePurchaseDto } from './dto/create-purchase.dto';
import { UpdatePurchaseDto } from './dto/update-purchase.dto';
import { Purchase } from './purchase.entity';

@Controller('purchases')
export class PurchaseController {
  constructor(private readonly purchaseService: PurchaseService) {}

  @Get()
  getPurchases(): Promise<Purchase[]> {
    return this.purchaseService.getPurchases();
  }

  @Get(':id')
  getPurchase(@Param('id', ParseIntPipe) id: number) {
    return this.purchaseService.getPurchase(id);
  }

  @Post()
  createPurchase(@Body() newPurchase: CreatePurchaseDto) {
    return this.purchaseService.createPurchase(newPurchase);
  }

  @Delete(':id')
  deletePurchase(@Param('id', ParseIntPipe) id: number) {
    return this.purchaseService.deletePurchase(id);
  }

  @Patch(':id')
  updatePurchase(@Param('id', ParseIntPipe) id: number, @Body() purchase: UpdatePurchaseDto) {
    return this.purchaseService.updatePurchase(id, purchase);
  }
}