import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './product.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>,
  ) {}

  async createProduct(product: CreateProductDto) {
    const productFound = await this.productRepository.findOne({
      where: { code: product.code },
    });

    if (productFound) {
      throw new HttpException('El código del producto ya existe', HttpStatus.CONFLICT);
    }

    const newProduct = this.productRepository.create({
      ...product,
      category: { id: product.category_id },
      unit: { id: product.unit_id },
      supplier: { id: product.supplier_id },
    });

    return this.productRepository.save(newProduct);
  }
  getProductFromView(id: number) {
    return this.productRepository.query(
      'SELECT * FROM products_view WHERE id = $1',
      [id],
    );
  }

  async getProducts() {
    const products = await this.productRepository.find({
      relations: ['category', 'unit', 'supplier'],
    });

    return products.map((product) => ({
      ...product,
      sale_price: parseFloat(product.sale_price as unknown as string),
      purchase_price: parseFloat(product.purchase_price as unknown as string),
    }));
  }

  async getProduct(id: number) {
    const productFound = await this.productRepository.findOne({
      where: { id },
      relations: ['category', 'unit', 'supplier'],
    });

    if (!productFound) {
      throw new HttpException('Producto no encontrado', HttpStatus.NOT_FOUND);
    }

    return {
      ...productFound,
      sale_price: parseFloat(productFound.sale_price as unknown as string),
      purchase_price: parseFloat(productFound.purchase_price as unknown as string),
    };
  }

  async deleteProduct(id: number) {
    const productFound = await this.productRepository.findOne({ where: { id } });

    if (!productFound) {
      throw new HttpException('Producto no encontrado', HttpStatus.NOT_FOUND);
    }

    return this.productRepository.delete({ id });
  }

  async updateProduct(id: number, product: UpdateProductDto) {
    const productFound = await this.productRepository.findOne({ where: { id } });

    if (!productFound) {
      throw new HttpException('Producto no encontrado', HttpStatus.NOT_FOUND);
    }

    // Preparar relaciones si vienen en la actualización
    const updatedFields: any = { ...product };

    if (product.category_id) {
      updatedFields.category = { id: product.category_id };
    }

    if (product.unit_id) {
      updatedFields.unit = { id: product.unit_id };
    }

    if (product.supplier_id) {
      updatedFields.supplier = { id: product.supplier_id };
    }

    // Eliminar los *_id ya que no son columnas reales en la entidad
    delete updatedFields.category_id;
    delete updatedFields.unit_id;
    delete updatedFields.supplier_id;

    const updatedProduct = Object.assign(productFound, updatedFields);

    return this.productRepository.save(updatedProduct);
  }
}
