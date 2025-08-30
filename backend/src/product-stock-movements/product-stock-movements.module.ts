import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductStockMovementController } from './product-stock-movements.controller';
import { ProductStockMovementService } from './product-stock-movements.service';
import { ProductStockMovement } from './product-stock-movement.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ProductStockMovement])],
  controllers: [ProductStockMovementController],
  providers: [ProductStockMovementService],
})
export class ProductStockMovementModule {}