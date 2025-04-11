/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';
import { UsersRepository } from './users.repository';
import { Auth } from '../auth/auth.interface';
import { User } from '../../entities/users.entity';

@Injectable()
export class UsersService {
  constructor(private usersRepository: UsersRepository) {}

  getUsers(): Promise<Omit<User, 'password'>[]> {
    return this.usersRepository.getUsers();
  }

  getUserById(id: string): Promise<Omit<User, 'password'>> {
    return this.usersRepository.getById(id);
  }

  // createUser(user): Promise<string> {
  //   return this.usersRepository.createUser(user);
  // }

  modifyUserById(id: string, user) {
    return this.usersRepository.putById(id, user);
  }

  deleteUserById(id: string): Promise<string> {
    return this.usersRepository.deleteById(id);
  }

  // userLogin(auth: Auth) {
  //   return this.usersRepository.userLogin(auth);
  // }
}
