import { Customer } from "src/customers/entities/customer.entity/customer.entity";
import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";


@Entity('orders')
export class Order {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Customer, { eager: true })
  customer: Customer;

  @Column('decimal')
  total: number;

  @Column()
  status: string;

  @Column({ type: 'nvarchar', nullable: true })
  notasInternas: string | null;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
