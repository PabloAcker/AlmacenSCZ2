import { Controller, Post, Body, Get, Param, ParseIntPipe, Delete, Patch } from '@nestjs/common';
import { ProductCategoryService } from './product-categories.service';
import { CreateProductCategoryDto } from './dto/create-product-category.dto';
import { UpdateProductCategoryDto } from './dto/update-product-category.dto';
import { ProductCategory } from './product-category.entity';

@Controller('product-categories')
export class ProductCategoryController {
  constructor(private readonly productCategoryService: ProductCategoryService) {}

  @Get()
  getProductCategories(): Promise<ProductCategory[]> {
    return this.productCategoryService.getProductCategories();
  }

  @Get(':id')
  getProductCategory(@Param('id', ParseIntPipe) id: number) {
    return this.productCategoryService.getProductCategory(id);
  }

  @Post()
  createProductCategory(@Body() newCategory: CreateProductCategoryDto) {
    return this.productCategoryService.createProductCategory(newCategory);
  }

  @Delete(':id')
  deleteProductCategory(@Param('id', ParseIntPipe) id: number) {
    return this.productCategoryService.deleteProductCategory(id);
  }

  @Patch(':id')
  updateProductCategory(@Param('id', ParseIntPipe) id: number, @Body() category: UpdateProductCategoryDto) {
    return this.productCategoryService.updateProductCategory(id, category);
  }
}