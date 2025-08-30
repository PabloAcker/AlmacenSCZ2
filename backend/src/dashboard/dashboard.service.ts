// src/dashboard/dashboard.service.ts
import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';

@Injectable()
export class DashboardService {
  constructor(private readonly dataSource: DataSource) {}

  async getSalesByCategory() {
    return this.dataSource.query(`
      SELECT c.name AS category, SUM(si.quantity * si.price) AS total
      FROM sale_items si
      JOIN products p ON p.id = si.product_id
      JOIN product_categories c ON c.id = p.category_id
      GROUP BY c.name
      ORDER BY total DESC
    `);
  }

  async getTopProducts() {
    return this.dataSource.query(`
      SELECT p.name, SUM(si.quantity) AS quantity
      FROM sale_items si
      JOIN products p ON p.id = si.product_id
      GROUP BY p.name
      ORDER BY quantity DESC
      LIMIT 10
    `);
  }

  async getStockByCategory() {
    return this.dataSource.query(`
      SELECT c.name AS category, SUM(p.stock) AS stock
      FROM products p
      JOIN product_categories c ON c.id = p.category_id
      GROUP BY c.name
      ORDER BY stock DESC
    `);
  }

  async getMonthlyEarnings() {
    return this.dataSource.query(`
      SELECT TO_CHAR(s.sale_date, 'Mon') AS month, SUM(s.total) AS earnings
      FROM sales s
      GROUP BY month, DATE_TRUNC('month', s.sale_date)
      ORDER BY DATE_TRUNC('month', s.sale_date)
    `);
  }

  async getCashFlow() {
    return this.dataSource.query(`
      SELECT 
        TO_CHAR(timestamp, 'Mon') AS month,
        SUM(CASE WHEN type = 'income' THEN amount ELSE 0 END) AS ingresos,
        SUM(CASE WHEN type = 'expense' THEN amount ELSE 0 END) AS egresos
      FROM cash_movements
      GROUP BY month, DATE_TRUNC('month', timestamp)
      ORDER BY DATE_TRUNC('month', timestamp)
    `);
  }
}
