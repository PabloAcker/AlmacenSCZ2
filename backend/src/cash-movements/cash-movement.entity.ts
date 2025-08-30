import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from 'typeorm';
import { CashRegisterSession } from '../cash-register-sessions/cash-register-session.entity';

@Entity({ name: 'cash_movements' })
export class CashMovement {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 10 })
  type: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ type: 'numeric', precision: 10, scale: 2, nullable: true })
  amount: number;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  timestamp: Date;

  @ManyToOne(() => CashRegisterSession, (session) => session.cashMovements)
  @JoinColumn({ name: 'session_id' })
  session: CashRegisterSession;
}