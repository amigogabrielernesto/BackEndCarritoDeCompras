import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User as UserEntity } from '../../entities/users.entity';

@Injectable()
export class UsersDbService {
  constructor(
    @InjectRepository(UserEntity)
    private usersRepository: Repository<UserEntity>,
  ) {}

  async createUser(user: UserEntity): Promise<number> {
    const savedUser = await this.usersRepository.save(user);
    return savedUser.id;
  }
}
