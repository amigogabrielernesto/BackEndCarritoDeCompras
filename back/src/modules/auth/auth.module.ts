/* eslint-disable prettier/prettier */
import { Module, NestModule, MiddlewareConsumer } from "@nestjs/common";
import { AuthController } from "./auth.controller";
import { AuthService } from "./auth.service";
import { LoggerGlobal } from "../../middlewares/logger";

@Module({
    providers: [AuthService],
    controllers: [AuthController],
})

export class AuthModule implements NestModule{
    configure(consumer: MiddlewareConsumer) {
        consumer.apply(LoggerGlobal).forRoutes("auth")
    }
}
