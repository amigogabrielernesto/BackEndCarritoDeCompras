/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';
import { UsersRepository } from './users.repository';
import { User } from '../../entities/users.entity';
import { UserPutDTO } from './userPut.DTO';

@Injectable()
export class UsersService {
  constructor(private usersRepository: UsersRepository) {}

  getUsers(
    page,
    limit,
  ): Promise<{
    page: number;
    limit: number;
    usuarios: Omit<User, 'password' | 'isAdmin'>[];
  }> {
    return this.usersRepository.getUsers(page, limit);
  }

  getUserById(id: string): Promise<Omit<User, 'password' | 'isAdmin'>> {
    return this.usersRepository.getById(id);
  }

  // createUser(user): Promise<string> {
  //   return this.usersRepository.createUser(user);
  // }

  modifyUserById(id: string, user: UserPutDTO, req) {
    return this.usersRepository.putById(id, user, req);
  }

  deleteUserById(id: string, req): Promise<string> {
    return this.usersRepository.deleteById(id, req);
  }

  // ==================================================
  promoteToAdmin(id: string): Promise<string> {
    return this.usersRepository.promoteToAdmin(id);
  }
}
