/* eslint-disable prettier/prettier */
import { Injectable } from "@nestjs/common"
import { Auth } from "./auth.interface"
import { UsersService } from "../users/users.service";

@Injectable()
export class AuthService {
    constructor(private readonly usersService: UsersService) {}

    async userLogin(auth: Auth): Promise<boolean> {
        return this.usersService.userLogin(auth);
    }
}

