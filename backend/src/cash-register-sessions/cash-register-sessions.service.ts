import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CashRegisterSession } from './cash-register-session.entity';
import { CreateCashRegisterSessionDto } from './dto/create-cash-register-session.dto';
import { UpdateCashRegisterSessionDto } from './dto/update-cash-register-session.dto';

@Injectable()
export class CashRegisterSessionService {
  constructor(
    @InjectRepository(CashRegisterSession)
    private readonly cashRegisterSessionRepository: Repository<CashRegisterSession>,
  ) {}

  async createCashRegisterSession(session: CreateCashRegisterSessionDto) {
    console.log('[CashSessions] payload recibido:', session);

    const newSession = this.cashRegisterSessionRepository.create({
      opened_at: new Date(),
      opening_amount: session.opening_amount,
      user: { id: session.user_id } as any,
    });

    const saved = await this.cashRegisterSessionRepository.save(newSession);
    console.log('[CashSessions] fila guardada (parcial):', saved);

    const withRelations = await this.cashRegisterSessionRepository.findOne({
      where: { id: saved.id },
      relations: ['user', 'cashMovements'],
    });
    console.log('[CashSessions] con relaciones:', withRelations);

    return withRelations;
  }

  getCashRegisterSessions() {
    return this.cashRegisterSessionRepository.find({
      relations: ['user', 'cashMovements'],
      order: { opened_at: 'DESC', id: 'DESC' },
    });
  }

  async getCashRegisterSession(id: number) {
    const sessionFound = await this.cashRegisterSessionRepository.findOne({
      where: { id },
      relations: ['user', 'cashMovements'],
    });

    if (!sessionFound) {
      throw new HttpException('Sesión de caja no encontrada', HttpStatus.NOT_FOUND);
    }
    return sessionFound;
  }

  async deleteCashRegisterSession(id: number) {
    const sessionFound = await this.cashRegisterSessionRepository.findOne({ where: { id } });
    if (!sessionFound) {
      throw new HttpException('Sesión de caja no encontrada', HttpStatus.NOT_FOUND);
    }
    return this.cashRegisterSessionRepository.delete({ id });
  }

  async updateCashRegisterSession(id: number, session: UpdateCashRegisterSessionDto) {
    const sessionFound = await this.cashRegisterSessionRepository.findOne({ where: { id } });
    if (!sessionFound) {
      throw new HttpException('Sesión de caja no encontrada', HttpStatus.NOT_FOUND);
    }

    const updated = Object.assign({}, sessionFound, {
      ...session,
      ...(session.user_id ? { user: { id: session.user_id } as any } : {}),
    });

    return this.cashRegisterSessionRepository.save(updated);
  }
}
