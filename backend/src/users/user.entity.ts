import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { Role } from '../roles/role.entity';
import { Sale } from 'src/sales/sale.entity';
import { Purchase } from '../purchases/purchase.entity';
import { Expense } from 'src/expenses/expense.entity';
import { UserActionLog } from '../user-actions-log/user-action-log.entity';
import { CashRegisterSession } from 'src/cash-register-sessions/cash-register-session.entity';

@Entity({ name: 'users' })
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 50, unique: true })
  username: string;

  @Column({ type: 'text' })
  password_hash: string;

  @Column({ default: true })
  active: boolean;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  created_at: Date;

  @ManyToOne(() => Role, (role) => role.users, { eager: false })
  @JoinColumn({ name: 'role_id' })
  role: Role;

  @OneToMany(() => Sale, (sale) => sale.user)
  sales: Sale[];

  @OneToMany(() => Purchase, (purchase) => purchase.user)
  purchases: Purchase[];

  @OneToMany(() => Expense, (expense) => expense.user)
  expenses: Expense[];

  @OneToMany(() => UserActionLog, (log) => log.user)
  userActions: UserActionLog[];

  @OneToMany(() => CashRegisterSession, (session) => session.user)
  cashRegisterSessions: CashRegisterSession[];
}