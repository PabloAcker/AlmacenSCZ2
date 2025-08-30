import { Controller, Post, Body, Get, Param, ParseIntPipe, Delete, Patch } from '@nestjs/common';
import { ExpenseService } from './expenses.service';
import { CreateExpenseDto } from './dto/create-expense.dto';
import { UpdateExpenseDto } from './dto/update-expense.dto';
import { Expense } from './expense.entity';

@Controller('expenses')
export class ExpenseController {
  constructor(private readonly expenseService: ExpenseService) {}

  @Get()
  getExpenses(): Promise<Expense[]> {
    return this.expenseService.getExpenses();
  }

  @Get(':id')
  getExpense(@Param('id', ParseIntPipe) id: number) {
    return this.expenseService.getExpense(id);
  }

  @Post()
  createExpense(@Body() newExpense: CreateExpenseDto) {
    return this.expenseService.createExpense(newExpense);
  }

  @Delete(':id')
  deleteExpense(@Param('id', ParseIntPipe) id: number) {
    return this.expenseService.deleteExpense(id);
  }

  @Patch(':id')
  updateExpense(@Param('id', ParseIntPipe) id: number, @Body() expense: UpdateExpenseDto) {
    return this.expenseService.updateExpense(id, expense);
  }
}