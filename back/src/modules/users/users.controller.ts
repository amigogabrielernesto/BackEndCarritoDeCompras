/* eslint-disable prettier/prettier */
import {Controller, Get, Post, Put, Delete, Param, Body,  HttpCode, UseGuards } from '@nestjs/common';
import {UsersService} from './users.service';
import { User } from './user.interface';
import { AuthGuard } from '../../guards/auth.guards';

@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService) {}

    @Get()
    @HttpCode(200)
    getUsers(): Promise<Omit<User, 'password'>[]> {
        return this.usersService.getUsers();
    }

    @Get(':id')
    @HttpCode(200)
    @UseGuards(AuthGuard)
    getUserById(@Param('id') id:string): Promise<Omit<User, 'password'>> {
        return this.usersService.getUserById(Number(id));
    }

    @Post()
    @HttpCode(201)
    createUser(@Body() user: Omit<User, 'id'>): Promise<number> {
        return this.usersService.createUser(user);
    }
    
    @Put(':id')
    @HttpCode(200)
    modifyUserById(@Param('id') id:string, @Body() user ): Promise<number> {
        return this.usersService.modifyUserById(Number(id), user)
    }

    @Delete(':id')
    @HttpCode(200)
    deleteUserById(@Param('id') id:string): Promise<number> {
        return this.usersService.deleteUserById(Number(id));
    }
}