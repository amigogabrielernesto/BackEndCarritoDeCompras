/* eslint-disable prettier/prettier */
import {Controller, Get} from '@nestjs/common';
import {AuthService} from './auth.service';

@Controller('Auth')
export class AuthController {
constructor(private readonly authService: AuthService) {}

    @Get()
    getAuth() {
        return "Return all auth";
    }
}