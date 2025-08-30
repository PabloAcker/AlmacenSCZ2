import { Controller, Post, Body, Get, Param, ParseIntPipe, Delete, Patch } from '@nestjs/common';
import { CashRegisterSessionService } from './cash-register-sessions.service';
import { CreateCashRegisterSessionDto } from './dto/create-cash-register-session.dto';
import { UpdateCashRegisterSessionDto } from './dto/update-cash-register-session.dto';
import { CashRegisterSession } from './cash-register-session.entity';

@Controller('cash-register-sessions')
export class CashRegisterSessionController {
  constructor(private readonly cashRegisterSessionService: CashRegisterSessionService) {}

  @Get()
  getCashRegisterSessions(): Promise<CashRegisterSession[]> {
    return this.cashRegisterSessionService.getCashRegisterSessions();
  }

  @Get(':id')
  getCashRegisterSession(@Param('id', ParseIntPipe) id: number) {
    return this.cashRegisterSessionService.getCashRegisterSession(id);
  }

  @Post()
  createCashRegisterSession(@Body() newSession: CreateCashRegisterSessionDto) {
    return this.cashRegisterSessionService.createCashRegisterSession(newSession);
  }

  @Delete(':id')
  deleteCashRegisterSession(@Param('id', ParseIntPipe) id: number) {
    return this.cashRegisterSessionService.deleteCashRegisterSession(id);
  }

  @Patch(':id')
  updateCashRegisterSession(@Param('id', ParseIntPipe) id: number, @Body() session: UpdateCashRegisterSessionDto) {
    return this.cashRegisterSessionService.updateCashRegisterSession(id, session);
  }
}