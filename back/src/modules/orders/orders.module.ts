/* eslint-disable prettier/prettier */
import { Module, NestModule, MiddlewareConsumer } from '@nestjs/common';
import { OrdersController } from './orders.controller';
import { OrdersService } from './orders.service';
import { LoggerGlobal } from '../../middlewares/logger';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Order } from '../../entities/orders.entity';

const mockOrdersService = {
  getOrders: () => 'Esto es un servicio mock de Ordenes',
};

@Module({
  imports: [TypeOrmModule.forFeature([Order])],
  providers: [
    { provide: OrdersService, useValue: mockOrdersService },
    OrdersService,
  ],
  controllers: [OrdersController],
})
export class OrdersModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerGlobal).forRoutes('orders');
  }
}
