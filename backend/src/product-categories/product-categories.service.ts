import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProductCategory } from './product-category.entity';
import { CreateProductCategoryDto } from './dto/create-product-category.dto';
import { UpdateProductCategoryDto } from './dto/update-product-category.dto';

@Injectable()
export class ProductCategoryService {
  constructor(
    @InjectRepository(ProductCategory)
    private readonly productCategoryRepository: Repository<ProductCategory>,
  ) {}

  async createProductCategory(category: CreateProductCategoryDto) {
    const categoryFound = await this.productCategoryRepository.findOne({
      where: { name: category.name },
    });

    if (categoryFound) {
      throw new HttpException('La categoría ya existe', HttpStatus.CONFLICT);
    }

    const newCategory = this.productCategoryRepository.create(category);
    return this.productCategoryRepository.save(newCategory);
  }

  getProductCategories() {
    return this.productCategoryRepository.find();
  }

  async getProductCategory(id: number) {
    const categoryFound = await this.productCategoryRepository.findOne({ where: { id } });

    if (!categoryFound) {
      throw new HttpException('Categoría no encontrada', HttpStatus.NOT_FOUND);
    }

    return categoryFound;
  }

  async deleteProductCategory(id: number) {
    const categoryFound = await this.productCategoryRepository.findOne({ where: { id } });

    if (!categoryFound) {
      throw new HttpException('Categoría no encontrada', HttpStatus.NOT_FOUND);
    }

    return this.productCategoryRepository.delete({ id });
  }

  async updateProductCategory(id: number, category: UpdateProductCategoryDto) {
    const categoryFound = await this.productCategoryRepository.findOne({ where: { id } });

    if (!categoryFound) {
      throw new HttpException('Categoría no encontrada', HttpStatus.NOT_FOUND);
    }

    const updateCategory = Object.assign(categoryFound, category);
    return this.productCategoryRepository.save(updateCategory);
  }
}