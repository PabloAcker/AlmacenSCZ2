import { Controller, Post, Body, Get, Param, ParseIntPipe, Delete, Patch } from '@nestjs/common';
import { DiscountService } from './discounts.service';
import { CreateDiscountDto } from './dto/create-discount.dto';
import { UpdateDiscountDto } from './dto/update-discount.dto';
import { Discount } from './discount.entity';

@Controller('discounts')
export class DiscountController {
  constructor(private readonly discountService: DiscountService) {}

  @Get()
  getDiscounts(): Promise<Discount[]> {
    return this.discountService.getDiscounts();
  }

  @Get(':id')
  getDiscount(@Param('id', ParseIntPipe) id: number) {
    return this.discountService.getDiscount(id);
  }

  @Post()
  createDiscount(@Body() newDiscount: CreateDiscountDto) {
    return this.discountService.createDiscount(newDiscount);
  }

  @Delete(':id')
  deleteDiscount(@Param('id', ParseIntPipe) id: number) {
    return this.discountService.deleteDiscount(id);
  }

  @Patch(':id')
  updateDiscount(@Param('id', ParseIntPipe) id: number, @Body() discount: UpdateDiscountDto) {
    return this.discountService.updateDiscount(id, discount);
  }
}