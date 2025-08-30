import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Expense } from './expense.entity';
import { CreateExpenseDto } from './dto/create-expense.dto';
import { UpdateExpenseDto } from './dto/update-expense.dto';

@Injectable()
export class ExpenseService {
  constructor(
    @InjectRepository(Expense)
    private readonly expenseRepository: Repository<Expense>,
  ) {}

  async createExpense(expense: CreateExpenseDto) {
    const newExpense = this.expenseRepository.create(expense);
    return this.expenseRepository.save(newExpense);
  }

  getExpenses() {
    return this.expenseRepository.find({ relations: ['user', 'supplier'] });
  }

  async getExpense(id: number) {
    const expenseFound = await this.expenseRepository.findOne({
      where: { id },
      relations: ['user', 'supplier'],
    });

    if (!expenseFound) {
      throw new HttpException('Gasto no encontrado', HttpStatus.NOT_FOUND);
    }

    return expenseFound;
  }

  async deleteExpense(id: number) {
    const expenseFound = await this.expenseRepository.findOne({ where: { id } });

    if (!expenseFound) {
      throw new HttpException('Gasto no encontrado', HttpStatus.NOT_FOUND);
    }

    return this.expenseRepository.delete({ id });
  }

  async updateExpense(id: number, expense: UpdateExpenseDto) {
    const expenseFound = await this.expenseRepository.findOne({ where: { id } });

    if (!expenseFound) {
      throw new HttpException('Gasto no encontrado', HttpStatus.NOT_FOUND);
    }

    const updateExpense = Object.assign(expenseFound, expense);
    return this.expenseRepository.save(updateExpense);
  }
}