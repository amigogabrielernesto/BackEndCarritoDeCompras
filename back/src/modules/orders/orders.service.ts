/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';
import { OrdersRepository } from './orders.repository';
import { Order } from '../../entities/orders.entity';
//import { CreateOrderDto } from './createOrder.DTO.Original';
import { OrderDto } from './orders.dto';

@Injectable()
export class OrdersService {
  constructor(private readonly ordersRepository: OrdersRepository) {}

  addOrder(order: OrderDto): Promise<Order> {
    return this.ordersRepository.addOrder(order);
  }

  getOrder(id: string): Promise<Order> {
    return this.ordersRepository.getOrder(id);
  }
}
