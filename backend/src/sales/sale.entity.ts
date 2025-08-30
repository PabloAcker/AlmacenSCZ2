import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { Client } from '../clients/client.entity';
import { Discount } from '../discounts/discount.entity';
import { User } from '../users/user.entity';
import { SaleItem } from 'src/sale-items/sale-item.entity';
import { SalePayment } from '../sale-payments/sale-payment.entity';

@Entity({ name: 'sales' })
export class Sale {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'numeric', precision: 10, scale: 2 })
  total: number;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  sale_date: Date;

  @ManyToOne(() => Client, (client) => client.sales)
  @JoinColumn({ name: 'client_id' })
  client: Client;

  @ManyToOne(() => Discount, (discount) => discount.sales)
  @JoinColumn({ name: 'discount_id' })
  discount: Discount;

  @ManyToOne(() => User, (user) => user.sales)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @OneToMany(() => SaleItem, (saleItem) => saleItem.sale, { cascade: true })
  saleItems: SaleItem[];

  @OneToMany(() => SalePayment, (salePayment) => salePayment.sale, { cascade: true })
  salePayments: SalePayment[];
}