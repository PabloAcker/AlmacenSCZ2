import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from 'typeorm';
import { User } from '../users/user.entity';

@Entity({ name: 'user_actions_log' })
export class UserActionLog {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'text' })
  action: string;

  @Column({ length: 100, nullable: true })
  table_name: string;

  @Column({ nullable: true })
  record_id: number;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  timestamp: Date;

  @ManyToOne(() => User, (user) => user.userActions)
  @JoinColumn({ name: 'user_id' })
  user: User;
}