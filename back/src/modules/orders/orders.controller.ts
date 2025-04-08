/* eslint-disable prettier/prettier */
import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Query,
  Body,
  HttpCode,
} from '@nestjs/common';
import { OrdersService } from './orders.service';
import { Order } from './orders.interface';
import { Order as OrderEntity } from '../../entities/orders.entity';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Get()
  getOrders() {
    return 'All Orders';
  }

  @Post()
  @HttpCode(201)
  createOrder(@Body() order: OrderEntity): Promise<string> {
    return this.ordersService.createOrder(order);
  }
}
