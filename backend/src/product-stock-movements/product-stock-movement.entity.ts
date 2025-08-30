import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Product } from '../products/product.entity';

@Entity({ name: 'product_stock_movements' })
export class ProductStockMovement {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  quantity: number;

  @Column({ length: 10 })
  movement_type: string;

  @Column({ type: 'text', nullable: true })
  reason: string;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  created_at: Date;

  @ManyToOne(() => Product, (product) => product.stockMovements)
  @JoinColumn({ name: 'product_id' })
  product: Product;
}