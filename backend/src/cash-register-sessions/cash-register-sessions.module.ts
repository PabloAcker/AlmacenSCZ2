import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CashRegisterSessionController } from './cash-register-sessions.controller';
import { CashRegisterSessionService } from './cash-register-sessions.service';
import { CashRegisterSession } from './cash-register-session.entity';

@Module({
  imports: [TypeOrmModule.forFeature([CashRegisterSession])],
  controllers: [CashRegisterSessionController],
  providers: [CashRegisterSessionService],
})
export class CashRegisterSessionModule {}