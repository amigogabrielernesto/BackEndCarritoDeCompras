/* eslint-disable prettier/prettier */
import {
  Controller,
  Get,
  Post,
  Param,
  UseGuards,
  Body,
  HttpCode,
  ParseUUIDPipe,
} from '@nestjs/common';
import { OrdersService } from './orders.service';
import { Order as OrderEntity } from '../../entities/orders.entity';
import { OrderDto } from './orders.dto';
import { AuthGuard } from '../auth/auth.guards';
import { ApiBearerAuth } from '@nestjs/swagger';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Get(':id')
  @HttpCode(200)
  @UseGuards(AuthGuard)
  @ApiBearerAuth()
  getOrder(@Param('id', ParseUUIDPipe) id: string): Promise<OrderEntity> {
    return this.ordersService.getOrder(id);
  }

  @Post()
  @HttpCode(201)
  @UseGuards(AuthGuard)
  @ApiBearerAuth()
  addOrder(@Body() order: OrderDto): Promise<OrderEntity> {
    return this.ordersService.addOrder(order);
  }
}
