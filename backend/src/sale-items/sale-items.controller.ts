import { Controller, Post, Body, Get, Param, ParseIntPipe, Delete, Patch } from '@nestjs/common';
import { SaleItemService } from './sale-items.service';
import { CreateSaleItemDto } from './dto/create-sale-item.dto';
import { UpdateSaleItemDto } from './dto/update-sale-item.dto';
import { SaleItem } from './sale-item.entity';
import { Query } from '@nestjs/common';

@Controller('sale-items')
export class SaleItemController {
  constructor(private readonly saleItemService: SaleItemService) {}

  @Get()
  getSaleItems(): Promise<SaleItem[]> {
    return this.saleItemService.getSaleItems();
  }

  @Get('view')
  async getItemsFromView(@Query('sale_id', ParseIntPipe) sale_id: number) {
    return this.saleItemService.getItemsFromView(sale_id);
  }

  @Get(':id')
  getSaleItem(@Param('id', ParseIntPipe) id: number) {
    return this.saleItemService.getSaleItem(id);
  }

  @Post()
  createSaleItem(@Body() newSaleItem: CreateSaleItemDto) {
    return this.saleItemService.createSaleItem(newSaleItem);
  }

  @Delete(':id')
  deleteSaleItem(@Param('id', ParseIntPipe) id: number) {
    return this.saleItemService.deleteSaleItem(id);
  }

  @Patch(':id')
  updateSaleItem(@Param('id', ParseIntPipe) id: number, @Body() saleItem: UpdateSaleItemDto) {
    return this.saleItemService.updateSaleItem(id, saleItem);
  }
}