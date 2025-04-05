import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  OneToOne,
  ManyToMany,
  JoinTable,
} from 'typeorm';

import { Order } from './orders.entity';
import { Product } from './products.entity';

@Entity({
  name: 'orderDetails',
})
export class OrderDetail {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ nullable: false })
  price: number;

  @OneToOne(() => Order, (order) => order.orderDetail)
  order: Order[];

  @ManyToMany(() => Product, (product) => product.orderDetails)
  products: Product[];
}
