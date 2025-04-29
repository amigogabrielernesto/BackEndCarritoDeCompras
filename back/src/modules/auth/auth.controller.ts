import {
  Controller,
  Post,
  HttpCode,
  Body,
  UseGuards,
  Req,
  Get,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { UserSignInDTO } from '../users/userSignIn.DTO';
import { UserSignUpDTO } from '../users/userSignUp.DTO';
import { User } from 'src/entities/users.entity';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AuthGuard } from './auth.guards';
//import { AuthGuard } from './auth.guards';

@ApiTags('User creation (SignUP) and user login (SignIn)')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('signin')
  @HttpCode(201)
  @ApiOperation({ summary: 'User Login (email and  password)' })
  async userLogin(@Body() auth: UserSignInDTO): Promise<object> {
    return this.authService.userLogin(auth);
  }

  @Post('signup')
  @HttpCode(201)
  @ApiOperation({ summary: 'User creation' })
  async userSignUp(
    @Body() user: UserSignUpDTO,
  ): Promise<Omit<User, 'password'>> {
    return this.authService.userSignUp(user);
  }

  @Get('whoami')
  @HttpCode(201)
  @ApiOperation({ summary: 'Who is it logged in' })
  @UseGuards(AuthGuard)
  @ApiBearerAuth()
  whoAmI(@Req() req) {
    console.log('hola', req.user);
    return req.user;
  }
}
