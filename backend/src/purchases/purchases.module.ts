import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PurchaseController } from './purchases.controller';
import { PurchaseService } from './purchases.service';
import { Purchase } from './purchase.entity';
import { Supplier } from 'src/supliers/supplier.entity';
import { PurchaseItem } from 'src/purchase-items/purchase-item.entity';
import { Product } from 'src/products/product.entity';
import { ProductStockMovement } from 'src/product-stock-movements/product-stock-movement.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Purchase, Supplier, PurchaseItem,
      Product,
      ProductStockMovement])],
  controllers: [PurchaseController],
  providers: [PurchaseService],
  exports: [PurchaseService],
})
export class PurchaseModule {}