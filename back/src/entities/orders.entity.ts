import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  OneToOne,
  ManyToOne,
  JoinTable,
} from 'typeorm';

import { User } from './users.entity';
import { OrderDetail } from './orderDetails.entity';

@Entity({
  name: 'orders',
})
export class Order {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ nullable: false })
  date: Date;

  @ManyToOne(() => User, (user) => user.orders)
  user: User[];

  @OneToOne(() => OrderDetail, (orderDetail) => orderDetail.order)
  @JoinTable()
  orderDetail: OrderDetail[];
}
