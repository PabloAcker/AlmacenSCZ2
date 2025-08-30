import { Controller, Post, Body, Get, Param, ParseIntPipe, Delete, Patch } from '@nestjs/common';
import { CashMovementService } from './cash-movements.service';
import { CreateCashMovementDto } from './dto/create-cash-movement.dto';
import { UpdateCashMovementDto } from './dto/update-cash-movement.dto';
import { CashMovement } from './cash-movement.entity';

@Controller('cash-movements')
export class CashMovementController {
  constructor(private readonly cashMovementService: CashMovementService) {}

  @Get()
  getCashMovements(): Promise<CashMovement[]> {
    return this.cashMovementService.getCashMovements();
  }

  @Get(':id')
  getCashMovement(@Param('id', ParseIntPipe) id: number) {
    return this.cashMovementService.getCashMovement(id);
  }

  @Post()
  createCashMovement(@Body() newMovement: CreateCashMovementDto) {
    return this.cashMovementService.createCashMovement(newMovement);
  }

  @Delete(':id')
  deleteCashMovement(@Param('id', ParseIntPipe) id: number) {
    return this.cashMovementService.deleteCashMovement(id);
  }

  @Patch(':id')
  updateCashMovement(@Param('id', ParseIntPipe) id: number, @Body() movement: UpdateCashMovementDto) {
    return this.cashMovementService.updateCashMovement(id, movement);
  }
}