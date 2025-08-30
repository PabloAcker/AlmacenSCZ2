// src/dashboard/dashboard.controller.ts
import { Controller, Get } from '@nestjs/common';
import { DashboardService } from './dashboard.service';

@Controller('dashboard')
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  @Get('sales-by-category')
  getSalesByCategory() {
    return this.dashboardService.getSalesByCategory();
  }

  @Get('top-products')
  getTopProducts() {
    return this.dashboardService.getTopProducts();
  }

  @Get('stock-by-category')
  getStockByCategory() {
    return this.dashboardService.getStockByCategory();
  }

  @Get('monthly-earnings')
  getMonthlyEarnings() {
    return this.dashboardService.getMonthlyEarnings();
  }

  @Get('cash-flow')
  getCashFlow() {
    return this.dashboardService.getCashFlow();
  }
}
