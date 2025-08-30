import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { Sale } from 'src/sales/sale.entity';

@Entity({ name: 'clients' })
export class Client {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100, nullable: true })
  name: string;

  @Column({ length: 50, nullable: true })
  nit: string;

  @OneToMany(() => Sale, (sale) => sale.client)
  sales: Sale[];
}