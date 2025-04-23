import { Controller, Post, HttpCode, Body, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { UserSignInDTO } from '../users/userSignIn.DTO';
import { UserSignUpDTO } from '../users/userSignUp.DTO';
import { User } from 'src/entities/users.entity';
import { ApiTags } from '@nestjs/swagger';
//import { AuthGuard } from './auth.guards';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('signin')
  @HttpCode(201)
  async userLogin(@Body() auth: UserSignInDTO): Promise<object> {
    return this.authService.userLogin(auth);
  }

  @Post('signup')
  @HttpCode(201)
  async userSignUp(
    @Body() user: UserSignUpDTO,
  ): Promise<Omit<User, 'password'>> {
    return this.authService.userSignUp(user);
  }
}
