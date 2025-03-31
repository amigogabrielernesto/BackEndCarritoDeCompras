/* eslint-disable prettier/prettier */
import { Module, NestModule, MiddlewareConsumer } from "@nestjs/common";
import { UsersController } from "./users.controller";
import { UsersService } from "./users.service";
import { LoggerGlobal } from "../../middlewares/logger";

@Module({
    providers: [UsersService],
    controllers: [UsersController],
})

export class UsersModule implements NestModule{
    configure(consumer: MiddlewareConsumer) {
        consumer.apply(LoggerGlobal).forRoutes("users")
    }
}
