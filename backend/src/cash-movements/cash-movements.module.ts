import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CashMovementController } from './cash-movements.controller';
import { CashMovementService } from './cash-movements.service';
import { CashMovement } from './cash-movement.entity';

@Module({
  imports: [TypeOrmModule.forFeature([CashMovement])],
  controllers: [CashMovementController],
  providers: [CashMovementService],
})
export class CashMovementModule {}