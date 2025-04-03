/* eslint-disable prettier/prettier */
import {Controller, Post, HttpCode, Body} from '@nestjs/common';
import {AuthService} from './auth.service';
import { Auth } from './auth.interface';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) {}

    @Post("signin")
    @HttpCode(201)
    userLogin(@Body() auth: Auth): Promise<boolean> {
            return this.authService.userLogin(auth);
            }
 }
