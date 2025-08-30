import { Controller, Post, Body, Get, Param, ParseIntPipe, Delete, Patch } from '@nestjs/common';
import { ProductStockMovementService } from './product-stock-movements.service';
import { CreateProductStockMovementDto } from './dto/create-product-stock-movement.dto';
import { UpdateProductStockMovementDto } from './dto/update-product-stock-movement.dto';
import { ProductStockMovement } from './product-stock-movement.entity';

@Controller('product-stock-movements')
export class ProductStockMovementController {
  constructor(private readonly productStockMovementService: ProductStockMovementService) {}

  @Get()
  getProductStockMovements(): Promise<ProductStockMovement[]> {
    return this.productStockMovementService.getProductStockMovements();
  }

  @Get(':id')
  getProductStockMovement(@Param('id', ParseIntPipe) id: number) {
    return this.productStockMovementService.getProductStockMovement(id);
  }

  @Post()
  createProductStockMovement(@Body() newMovement: CreateProductStockMovementDto) {
    return this.productStockMovementService.createProductStockMovement(newMovement);
  }

  @Delete(':id')
  deleteProductStockMovement(@Param('id', ParseIntPipe) id: number) {
    return this.productStockMovementService.deleteProductStockMovement(id);
  }

  @Patch(':id')
  updateProductStockMovement(@Param('id', ParseIntPipe) id: number, @Body() movement: UpdateProductStockMovementDto) {
    return this.productStockMovementService.updateProductStockMovement(id, movement);
  }
}