import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinTable,
} from 'typeorm';

import { Product } from './products.entity';

@Entity({
  name: 'categories ',
})
export class Category {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 50, nullable: false })
  name: string;

  @ManyToOne(() => Product, (product) => product.category)
  products: Product[];
}
