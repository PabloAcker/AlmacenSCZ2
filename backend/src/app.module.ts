import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import configuration from './config/configuration';

import { ProductCategoryModule } from './product-categories/product-categories.module';
import { UnitModule } from './units/units.module';
import { SupplierModule } from './supliers/supliers.module';
import { ProductModule } from './products/products.module';
import { ProductStockMovementModule } from './product-stock-movements/product-stock-movements.module';
import { ClientModule } from './clients/clients.module';
import { DiscountModule } from './discounts/discounts.module';
import { RoleModule } from './roles/roles.module';
import { UserModule } from './users/users.module';
import { SaleModule } from './sales/sales.module';
import { SaleItemModule } from './sale-items/sale-items.module';
import { SalePaymentModule } from './sale-payments/sale-payments.module';
import { UserActionLogModule } from './user-actions-log/user-actions-log.module';
import { PurchaseModule } from './purchases/purchases.module';
import { PurchaseItemModule } from './purchase-items/purchase-items.module';
import { ExpenseModule } from './expenses/expenses.module';
import { CashRegisterSessionModule } from './cash-register-sessions/cash-register-sessions.module';
import { CashMovementModule } from './cash-movements/cash-movements.module';
import { AuthModule } from './auth/auth.module';
import { JwtAuthGuard } from './auth/guards/jwt-auth.guard';
import { DashboardModule } from './dashboard/dashboard.module';

@Module({
  imports: [
    AuthModule,
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configuration],
      envFilePath: '.env',
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const isSSL = configService.get<string>('DB_SSL') === 'true';

        return {
          type: 'postgres',
          host: configService.get<string>('DB_HOST'),
          port: configService.get<number>('DB_PORT'),
          username: configService.get<string>('DB_USER'),
          password: configService.get<string>('DB_PASS'),
          database: configService.get<string>('DB_NAME'),
          autoLoadEntities: true,
          synchronize: false,
          ssl: { rejectUnauthorized: false } ,
        };
      },
    }),
    ProductCategoryModule,
    UnitModule,
    SupplierModule,
    ProductModule,
    ProductStockMovementModule,
    ClientModule,
    DiscountModule,
    RoleModule,
    UserModule,
    SaleModule,
    SaleItemModule,
    SalePaymentModule,
    UserActionLogModule,
    PurchaseModule,
    PurchaseItemModule,
    ExpenseModule,
    CashRegisterSessionModule,
    CashMovementModule,
    DashboardModule,
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
  ],
})
export class AppModule {}
