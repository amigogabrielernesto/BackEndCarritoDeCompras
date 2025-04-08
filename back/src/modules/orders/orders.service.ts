/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order as OrderEntity } from '../../entities/orders.entity';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(OrderEntity)
    private ordersRepository: Repository<OrderEntity>,
  ) {}

  async createOrder(order: OrderEntity): Promise<string> {
    await this.ordersRepository.save(order);
    // const savedOrder = await this.ordersRepository
    //   .createQueryBuilder()
    //   .insert()
    //   .into(OrderEntity)
    //   .values({order})
    //   .orIgnore()
    //   .execute();
    return 'grabado';
  }

  getOrders() {
    return 'Get All Orders';
  }
}
