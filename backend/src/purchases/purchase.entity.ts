import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { Supplier } from 'src/supliers/supplier.entity';
import { User } from '../users/user.entity';
import { PurchaseItem } from 'src/purchase-items/purchase-item.entity';

@Entity({ name: 'purchases' })
export class Purchase {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'numeric', precision: 10, scale: 2, nullable: true })
  total_amount: number;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  purchase_date: Date;

  @ManyToOne(() => Supplier, (supplier) => supplier.purchases, { eager: true })
  @JoinColumn({ name: 'supplier_id' })
  supplier: Supplier;

  @ManyToOne(() => User, (user) => user.purchases)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @OneToMany(() => PurchaseItem, (purchaseItem) => purchaseItem.purchase, { cascade: true })
  purchaseItems: PurchaseItem[];
}