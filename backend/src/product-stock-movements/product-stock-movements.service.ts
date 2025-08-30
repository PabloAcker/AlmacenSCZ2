import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProductStockMovement } from './product-stock-movement.entity';
import { CreateProductStockMovementDto } from './dto/create-product-stock-movement.dto';
import { UpdateProductStockMovementDto } from './dto/update-product-stock-movement.dto';

@Injectable()
export class ProductStockMovementService {
  constructor(
    @InjectRepository(ProductStockMovement)
    private readonly productStockMovementRepository: Repository<ProductStockMovement>,
  ) {}

  async createProductStockMovement(movement: CreateProductStockMovementDto) {
    if (!['in', 'out'].includes(movement.movement_type)) {
      throw new HttpException('Tipo de movimiento inválido', HttpStatus.BAD_REQUEST);
    }

    const newMovement = this.productStockMovementRepository.create(movement);
    return this.productStockMovementRepository.save(newMovement);
  }

  getProductStockMovements() {
    return this.productStockMovementRepository.find({ relations: ['product'] });
  }

  async getProductStockMovement(id: number) {
    const movementFound = await this.productStockMovementRepository.findOne({
      where: { id },
      relations: ['product'],
    });

    if (!movementFound) {
      throw new HttpException('Movimiento de stock no encontrado', HttpStatus.NOT_FOUND);
    }

    return movementFound;
  }

  async deleteProductStockMovement(id: number) {
    const movementFound = await this.productStockMovementRepository.findOne({ where: { id } });

    if (!movementFound) {
      throw new HttpException('Movimiento de stock no encontrado', HttpStatus.NOT_FOUND);
    }

    return this.productStockMovementRepository.delete({ id });
  }

  async updateProductStockMovement(id: number, movement: UpdateProductStockMovementDto) {
    const movementFound = await this.productStockMovementRepository.findOne({ where: { id } });

    if (!movementFound) {
      throw new HttpException('Movimiento de stock no encontrado', HttpStatus.NOT_FOUND);
    }

    if (movement.movement_type && !['in', 'out'].includes(movement.movement_type)) {
      throw new HttpException('Tipo de movimiento inválido', HttpStatus.BAD_REQUEST);
    }

    const updateMovement = Object.assign(movementFound, movement);
    return this.productStockMovementRepository.save(updateMovement);
  }
}