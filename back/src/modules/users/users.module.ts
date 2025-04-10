/* eslint-disable prettier/prettier */
import { Module, NestModule, MiddlewareConsumer } from '@nestjs/common';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { LoggerGlobal } from '../../middlewares/logger';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '../../entities/users.entity';
import { Order } from '../../entities/orders.entity';
import { UsersRepository } from './users.repository';
//import { AuthController } from '../auth/auth.controller';

@Module({
  imports: [TypeOrmModule.forFeature([User, Order])],
  providers: [UsersService, UsersRepository],
  controllers: [UsersController],
  exports: [UsersRepository, TypeOrmModule],
})
export class UsersModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerGlobal).forRoutes('users');
  }
}
