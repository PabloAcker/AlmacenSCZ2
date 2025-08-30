import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { ProductCategory } from '../product-categories/product-category.entity';
import { Unit } from '../units/unit.entity';
import { Supplier } from 'src/supliers/supplier.entity';
import { ProductStockMovement } from '../product-stock-movements/product-stock-movement.entity';
import { SaleItem } from '../sale-items/sale-item.entity';
import { PurchaseItem } from '../purchase-items/purchase-item.entity';

@Entity({ name: 'products' })
export class Product {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 255 })
  name: string;

  @Column({ type: 'numeric', precision: 10, scale: 2 })
  purchase_price: number;

  @Column({ type: 'numeric', precision: 10, scale: 2 })
  sale_price: number;

  @Column({ length: 100, unique: true, nullable: true })
  code: string;

  @Column({ default: 0 })
  stock: number;

  @Column({ type: 'date', nullable: true })
  expiration_date: Date;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  created_at: Date;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP', onUpdate: 'CURRENT_TIMESTAMP' })
  updated_at: Date;

  @ManyToOne(() => ProductCategory, (category) => category.products)
  @JoinColumn({ name: 'category_id' })
  category: ProductCategory;

  @ManyToOne(() => Unit, (unit) => unit.products)
  @JoinColumn({ name: 'unit_id' })
  unit: Unit;

  @ManyToOne(() => Supplier, (supplier) => supplier.products)
  @JoinColumn({ name: 'supplier_id' })
  supplier: Supplier;

  @OneToMany(() => ProductStockMovement, (stockMovement) => stockMovement.product)
  stockMovements: ProductStockMovement[];

  @OneToMany(() => SaleItem, (saleItem) => saleItem.product)
  saleItems: SaleItem[];

  @OneToMany(() => PurchaseItem, (purchaseItem) => purchaseItem.product)
  purchaseItems: PurchaseItem[];
}