/* eslint-disable prettier/prettier */
import { Module, NestModule, MiddlewareConsumer } from "@nestjs/common";
import { OrdersController } from "./orders.controller";
import { OrdersService } from "./orders.service";
import { LoggerGlobal } from "../../middlewares/logger";

const mockOrdersService = {
    getOrders: () => 'Esto es un servicio mock de Ordenes',
};

@Module({
    providers: [    {   provide: OrdersService,
                        useValue: mockOrdersService},
                    OrdersService
                ],
    controllers: [OrdersController],
})

export class OrdersModule implements NestModule{
    configure(consumer: MiddlewareConsumer) {
        consumer.apply(LoggerGlobal).forRoutes("orders")
    }
}
