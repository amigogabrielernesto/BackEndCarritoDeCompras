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
  ParseUUIDPipe,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { User } from './user.interface';
import { User as UserEntity } from '../../entities/users.entity';
import { AuthGuard } from '../auth/auth.guards';
import { UserDTO } from './users.DTO';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  @HttpCode(200)
  @UseGuards(AuthGuard)
  getUsers(
    @Query('page') page: string = '1',
    @Query('limit') limit: string = '5',
  ): Promise<Omit<UserEntity, 'password'>[]> {
    console.log('page', page, 'y limit', limit);
    return this.usersService.getUsers();
  }

  @Get(':id')
  @HttpCode(200)
  @UseGuards(AuthGuard)
  getUserById(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<Omit<UserEntity, 'password'>> {
    return this.usersService.getUserById(id);
  }

  // @Post()
  // @HttpCode(201)
  // createUser(@Body() user: UserDTO): Promise<string> {
  //   return this.usersService.createUser(user);
  // }

  @Put(':id')
  @HttpCode(200)
  @UseGuards(AuthGuard)
  modifyUserById(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() user,
  ): Promise<string> {
    return this.usersService.modifyUserById(id, user);
  }

  @Delete(':id')
  @HttpCode(200)
  @UseGuards(AuthGuard)
  deleteUserById(@Param('id', ParseUUIDPipe) id: string): Promise<string> {
    return this.usersService.deleteUserById(id);
  }
}
