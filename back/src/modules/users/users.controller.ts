/* eslint-disable prettier/prettier */
import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Query,
  Body,
  HttpCode,
  UseGuards,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { User } from './user.interface';
import { User as UserEntity } from '../../entities/users.entity';
import { AuthGuard } from '../auth/auth.guards';
import { UsersDbService } from './users.DbService';

@Controller('users')
export class UsersController {
  constructor(
    private readonly usersService: UsersService,
    private readonly usersDbService: UsersDbService,
  ) {}

  @Get()
  @HttpCode(200)
  @UseGuards(AuthGuard)
  getUsers(
    @Query('page') page: string = '1',
    @Query('limit') limit: string = '5',
  ): Promise<Omit<User, 'password'>[]> {
    console.log('page', page, 'y limit', limit);
    return this.usersService.getUsers();
  }

  @Get(':id')
  @HttpCode(200)
  @UseGuards(AuthGuard)
  getUserById(@Param('id') id: string): Promise<Omit<User, 'password'>> {
    return this.usersService.getUserById(Number(id));
  }

  @Post()
  @HttpCode(201)
  createUser(@Body() user: Omit<User, 'id'>): Promise<number> {
    return this.usersService.createUser(user);
  }

  @Post('db')
  @HttpCode(201)
  createUserDb(@Body() user: UserEntity): Promise<string> {
    return this.usersDbService.createUser(user);
  }

  @Put(':id')
  @HttpCode(200)
  @UseGuards(AuthGuard)
  modifyUserById(@Param('id') id: string, @Body() user): Promise<number> {
    return this.usersService.modifyUserById(Number(id), user);
  }

  @Delete(':id')
  @HttpCode(200)
  @UseGuards(AuthGuard)
  deleteUserById(@Param('id') id: string): Promise<number> {
    return this.usersService.deleteUserById(Number(id));
  }
}
