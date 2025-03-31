/* eslint-disable prettier/prettier */
import {Controller, Get} from '@nestjs/common';
import {OrdersService} from './orders.service';

@Controller('orders')
export class OrdersController {
constructor(private readonly ordersService: OrdersService) {}

    @Get()
    getOrders() {
        return "All Orders";
    }
}