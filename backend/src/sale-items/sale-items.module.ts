import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SaleItemController } from './sale-items.controller';
import { SaleItemService } from './sale-items.service';
import { SaleItem } from './sale-item.entity';

@Module({
  imports: [TypeOrmModule.forFeature([SaleItem])],
  controllers: [SaleItemController],
  providers: [SaleItemService],
})
export class SaleItemModule {}
