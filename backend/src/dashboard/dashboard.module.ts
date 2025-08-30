import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DashboardController } from './dashboard.controller';
import { DashboardService } from './dashboard.service';
import { Sale } from '../sales/sale.entity';
import { SaleItem } from '../sale-items/sale-item.entity';
import { Product } from '../products/product.entity';
import { CashMovement } from '../cash-movements/cash-movement.entity';
import { ProductStockMovement } from '../product-stock-movements/product-stock-movement.entity';
import { ProductCategory } from '../product-categories/product-category.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Sale,
      SaleItem,
      Product,
      CashMovement,
      ProductStockMovement,
      ProductCategory,
    ]),
  ],
  controllers: [DashboardController],
  providers: [DashboardService],
})
export class DashboardModule {}
