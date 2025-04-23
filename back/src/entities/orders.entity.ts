import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  OneToOne,
  ManyToOne,
  JoinColumn,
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

  @OneToOne(() => OrderDetail, { cascade: true })
  @JoinColumn({ name: 'orderDetailId' }) // 👈 importante: esto define quién tiene la FK
  orderDetail: OrderDetail;

  @ManyToOne(() => User, (user) => user.orders, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: User;
}
