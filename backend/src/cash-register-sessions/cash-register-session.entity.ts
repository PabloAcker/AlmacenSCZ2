// backend/src/cash-register-sessions/cash-register-session.entity.ts
import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { User } from '../users/user.entity';
import { CashMovement } from 'src/cash-movements/cash-movement.entity';

@Entity({ name: 'cash_register_sessions' })
export class CashRegisterSession {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  opened_at: Date;

  @Column({ type: 'timestamp', nullable: true })
  closed_at: Date;

  @Column({ type: 'numeric', precision: 10, scale: 2, nullable: true })
  opening_amount: number;

  @Column({ type: 'numeric', precision: 10, scale: 2, nullable: true })
  closing_amount: number;

  @Column({ type: 'numeric', precision: 10, scale: 2, nullable: true })
  difference: number;

  // 👇 users.id es la PK real en la entidad User
  @ManyToOne(() => User, (user) => user.cashRegisterSessions, { nullable: true })
  @JoinColumn({ name: 'user_id', referencedColumnName: 'id' })
  user: User | null;

  @OneToMany(() => CashMovement, (cashMovement) => cashMovement.session)
  cashMovements: CashMovement[];
}
