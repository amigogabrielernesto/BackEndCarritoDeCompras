import { Controller, Post, HttpCode, Body, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { UserSignInDTO } from '../users/userSignIn.DTO';
import { UserSignUpDTO } from '../users/userSignUp.DTO';
import { User } from 'src/entities/users.entity';
//import { AuthGuard } from './auth.guards';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('signin')
  //@UseGuards(AuthGuard)
  @HttpCode(201)
  async userLogin(@Body() auth: UserSignInDTO): Promise<string> {
    return this.authService.userLogin(auth);
  }

  @Post('signup')
  //@UseGuards(AuthGuard)
  @HttpCode(201)
  async userSignUp(
    @Body() user: UserSignUpDTO,
  ): Promise<Omit<User, 'password'>> {
    return this.authService.userSignUp(user);
  }
}
