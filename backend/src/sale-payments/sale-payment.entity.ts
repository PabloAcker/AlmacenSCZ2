import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Sale } from '../sales/sale.entity';

export enum PaymentType {
  CASH = 'cash',
  QR = 'qr',
  TRANSFER = 'transfer',
}

@Entity({ name: 'sale_payments' })
export class SalePayment {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'enum', enum: PaymentType })
  payment_type: PaymentType;

  @Column({ type: 'numeric', precision: 10, scale: 2 })
  amount: number;

  @ManyToOne(() => Sale, (sale) => sale.salePayments, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'sale_id' })
  sale: Sale;
}