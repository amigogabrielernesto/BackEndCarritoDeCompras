/* eslint-disable prettier/prettier */
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersRepository } from '../users/users.repository';
import { User } from '../../entities/users.entity';
import { LoginUserDto } from '../users/users.login.DTO';

@Injectable()
export class AuthService {
  constructor(private readonly usersRepository: UsersRepository) {}

  async userLogin({ email, password }: LoginUserDto): Promise<string> {
    const user: User | null = await this.usersRepository.getUserByEmail(email);
    if (!user || user.password !== password) {
      throw new UnauthorizedException('Not valid Credentials');
    }
    return 'login Succesful';
  }
}
