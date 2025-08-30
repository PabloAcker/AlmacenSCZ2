import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CashMovement } from './cash-movement.entity';
import { CreateCashMovementDto } from './dto/create-cash-movement.dto';
import { UpdateCashMovementDto } from './dto/update-cash-movement.dto';

@Injectable()
export class CashMovementService {
  constructor(
    @InjectRepository(CashMovement)
    private readonly cashMovementRepository: Repository<CashMovement>,
  ) {}

  async createCashMovement(movement: CreateCashMovementDto) {
    if (!['income', 'expense'].includes(movement.type)) {
      throw new HttpException('Tipo de movimiento inválido', HttpStatus.BAD_REQUEST);
    }

    const newMovement = this.cashMovementRepository.create({
      amount: movement.amount,
      description: movement.description,
      type: movement.type,
      session: { id: movement.session_id },
    });
    return this.cashMovementRepository.save(newMovement);
  }

  getCashMovements() {
    // ✅ devolvemos también el usuario de la sesión
    return this.cashMovementRepository.find({
      relations: ['session', 'session.user'],
      order: { timestamp: 'ASC' },
    });
  }

  async getCashMovement(id: number) {
    const movementFound = await this.cashMovementRepository.findOne({
      where: { id },
      relations: ['session', 'session.user'],
    });

    if (!movementFound) {
      throw new HttpException('Movimiento de caja no encontrado', HttpStatus.NOT_FOUND);
    }

    return movementFound;
  }

  async deleteCashMovement(id: number) {
    const movementFound = await this.cashMovementRepository.findOne({ where: { id } });

    if (!movementFound) {
      throw new HttpException('Movimiento de caja no encontrado', HttpStatus.NOT_FOUND);
    }

    return this.cashMovementRepository.delete({ id });
  }

  async updateCashMovement(id: number, movement: UpdateCashMovementDto) {
    const movementFound = await this.cashMovementRepository.findOne({ where: { id } });

    if (!movementFound) {
      throw new HttpException('Movimiento de caja no encontrado', HttpStatus.NOT_FOUND);
    }

    if (movement.type && !['income', 'expense'].includes(movement.type)) {
      throw new HttpException('Tipo de movimiento inválido', HttpStatus.BAD_REQUEST);
    }

    const updateMovement = Object.assign(movementFound, movement);
    return this.cashMovementRepository.save(updateMovement);
  }
}
