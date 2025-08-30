import { Controller, Post, Body, Get, Param, ParseIntPipe, Delete, Patch } from '@nestjs/common';
import { SaleService } from './sales.service';
import { CreateSaleDto } from './dto/create-sale.dto';
import { UpdateSaleDto } from './dto/update-sale.dto';
import { CreateSaleSPDto } from './dto/create-sale-sp.dto';
import { Sale } from './sale.entity';

@Controller('sales')
export class SaleController {
  constructor(private readonly saleService: SaleService) {}

  @Get()
  getSales(): Promise<Sale[]> {
    return this.saleService.getSales();
  }

  @Get(':id')
  getSale(@Param('id', ParseIntPipe) id: number) {
    return this.saleService.getSale(id);
  }

  @Post()
  createSale(@Body() newSale: CreateSaleDto) {
    return this.saleService.createSale(newSale);
  }
 @Post('make-sale')
makeSale(@Body() data: CreateSaleSPDto) {
  return this.saleService.makeSaleWithSP(data);
}

  @Delete(':id')
  deleteSale(@Param('id', ParseIntPipe) id: number) {
    return this.saleService.deleteSale(id);
  }

  @Patch(':id')
  updateSale(@Param('id', ParseIntPipe) id: number, @Body() sale: UpdateSaleDto) {
    return this.saleService.updateSale(id, sale);
  }
}