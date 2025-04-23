/* eslint-disable prettier/prettier */
import {
  Controller,
  Get,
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
import { User as UserEntity } from '../../entities/users.entity';
import { AuthGuard } from '../auth/auth.guards';
import { RolesGuard } from 'src/guards/roles.guard';
import { Roles } from 'src/decorators/roles.decorator';
import { Role } from '../auth/roles.enum';
import { ApiBearerAuth } from '@nestjs/swagger';
import { UserSignUpDTO } from './userSignUp.DTO';
import { UserPutDTO } from './userPut.DTO';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  @HttpCode(200)
  @Roles(Role.Admin)
  @UseGuards(AuthGuard, RolesGuard)
  @ApiBearerAuth()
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
  @ApiBearerAuth()
  getUserById(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<Omit<UserEntity, 'password' | 'isAdmin'>> {
    return this.usersService.getUserById(id);
  }

  //=====================================================
  @Put('promote/:id')
  @HttpCode(200)
  @Roles(Role.Admin)
  @UseGuards(AuthGuard, RolesGuard)
  @ApiBearerAuth()
  promotoToAdmin(@Param('id', ParseUUIDPipe) id: string): Promise<string> {
    return this.usersService.promoteToAdmin(id);
  }
  //=====================================================

  @Put(':id')
  @HttpCode(200)
  @UseGuards(AuthGuard)
  @ApiBearerAuth()
  modifyUserById(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() user: UserPutDTO,
  ): Promise<string> {
    return this.usersService.modifyUserById(id, user);
  }

  @Delete(':id')
  @HttpCode(200)
  @UseGuards(AuthGuard)
  @ApiBearerAuth()
  deleteUserById(@Param('id', ParseUUIDPipe) id: string): Promise<string> {
    return this.usersService.deleteUserById(id);
  }

  @UseGuards(AuthGuard, RolesGuard)
  @Roles(Role.Admin)
  @Get('admin')
  //@UseGuards(AuthGuard, RolesGuard)
  getAdmin() {
    return 'ruta protegida solo para administradores';
  }
}
