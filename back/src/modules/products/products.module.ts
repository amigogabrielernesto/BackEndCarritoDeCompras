/* eslint-disable prettier/prettier */
import { Module, NestModule, MiddlewareConsumer } from "@nestjs/common";
import { ProductsController } from "./products.controller";
import { ProductsService } from "./products.service";
import { LoggerGlobal } from "../../middlewares/logger";

@Module({
    providers: [ProductsService],
    controllers: [ProductsController],
})

export class ProductsModule implements NestModule{
    configure(consumer: MiddlewareConsumer) {
        consumer.apply(LoggerGlobal).forRoutes("products")
    }
}
