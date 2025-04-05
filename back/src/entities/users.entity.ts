import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  OneToMany,
  JoinTable,
} from 'typeorm';
import { Order } from './orders.entity';

@Entity({
  name: 'users',
})
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 50, nullable: false })
  name: string;

  @Column({ unique: true, nullable: false })
  email: string;

  @Column({ length: 60, nullable: false })
  password: string;

  @Column({ length: 20 })
  phone: string;

  @Column({ length: 50 })
  country: string;

  @Column({ length: 50 })
  address: string;

  @Column({ length: 50 })
  city: string;

  @OneToMany(() => Order, (order) => order.user, { cascade: true })
  @JoinTable()
  orders: Order[];
}
