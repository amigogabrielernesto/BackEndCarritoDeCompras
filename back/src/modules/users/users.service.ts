/* eslint-disable prettier/prettier */
import { Injectable } from "@nestjs/common"
import { UsersRepository } from "./users.repository";
import { Auth } from "../auth/auth.interface";
import { User } from './user.interface';

@Injectable()
export class UsersService {
    constructor(private usersRepository: UsersRepository) {}
    
    getUsers(): Promise<Omit<User, 'password'>[]> {
        return this.usersRepository.getUsers();
    }
    
    getUserById(id: number) {
        return this.usersRepository.getById(id);
    }
        
    createUser(user): Promise<number> {
        return this.usersRepository.createUser(user)
    }
    
    modifyUserById(id: number,user) {
        return this.usersRepository.putById(id, user);
    }

    deleteUserById(id: number) {
        return this.usersRepository.deleteById(id);
    }

    userLogin(auth: Auth) {
        return this.usersRepository.userLogin(auth);
    }
}

