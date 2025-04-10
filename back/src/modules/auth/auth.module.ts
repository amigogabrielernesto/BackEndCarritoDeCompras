/* eslint-disable prettier/prettier */
import { Module, NestModule, MiddlewareConsumer } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from '../users/users.module';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { LoggerGlobal } from '../../middlewares/logger';
import { User } from '../../entities/users.entity';
import { UsersRepository } from '../users/users.repository';

@Module({
  //imports: [TypeOrmModule.forFeature([User])],
  imports: [UsersModule],
  providers: [AuthService, UsersRepository],
  controllers: [AuthController],
})
export class AuthModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerGlobal).forRoutes('auth');
  }
}
