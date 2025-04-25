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
  Req,
} from '@nestjs/common';
import { OrdersService } from './orders.service';
import { Order as OrderEntity } from '../../entities/orders.entity';
import { OrderDto } from './orders.dto';
import { AuthGuard } from '../auth/auth.guards';
import { ApiBearerAuth, ApiBody, ApiOperation } from '@nestjs/swagger';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Get(':id')
  @HttpCode(200)
  @UseGuards(AuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Obtener la orden de un pedido especifico' })
  getOrder(@Param('id', ParseUUIDPipe) id: string): Promise<OrderEntity> {
    return this.ordersService.getOrder(id);
  }

  @Post()
  @HttpCode(201)
  @UseGuards(AuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create an Order with selected products' })
  @ApiBody({ type: OrderDto })
  addOrder(@Body() order: OrderDto, @Req() req: Request) {
    return this.ordersService.addOrder(order, req);
  }
}
