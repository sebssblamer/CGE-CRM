import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('customers')
export class Customer {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ nullable: true })
  email: string;

  @Column({ nullable: true })
  phone: string;

  @Column({ type: 'nvarchar', nullable: true })
  address: string | null;

  @Column({ type: 'nvarchar', nullable: true })
  documentoFiscal: string | null;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
