/* eslint-disable prettier/prettier */
import { Module, NestModule, MiddlewareConsumer } from "@nestjs/common";
import { AuthController } from "./auth.controller";
import { AuthService } from "./auth.service";
import { LoggerGlobal } from "../../middlewares/logger";
import { UsersModule} from "../users/users.module";

@Module({
    imports: [UsersModule],
    providers: [AuthService, ],
    controllers: [AuthController],
})

export class AuthModule implements NestModule{
    configure(consumer: MiddlewareConsumer) {
        consumer.apply(LoggerGlobal).forRoutes("auth")
    }
}
