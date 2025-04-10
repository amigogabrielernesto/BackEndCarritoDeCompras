/* eslint-disable prettier/prettier */
import { Controller, Post, HttpCode, Body, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginUserDto } from '../users/users.login.DTO';
import { AuthGuard } from './auth.guards';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('signin')
  //@UseGuards(AuthGuard)
  @HttpCode(201)
  async userLogin(@Body() auth: LoginUserDto): Promise<string> {
    return this.authService.userLogin(auth);
  }
}
