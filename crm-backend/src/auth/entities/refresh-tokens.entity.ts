import { User } from 'src/users/entities/user.entity/user.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
} from 'typeorm';

@Entity('refresh_tokens')
export class RefreshToken {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User, { eager: true })
  user: User;

  @Column()
  token: string;

  @CreateDateColumn({ type: 'datetime2' })
  createdAt: Date;

  @Column({ type: 'datetime2', nullable: true })
  revokedAt: Date | null;
}
