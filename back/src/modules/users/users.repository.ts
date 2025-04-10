import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';
import { User as UserEntity } from '../../entities/users.entity';
import { Order } from '../../entities/orders.entity';
import { Auth } from '../auth/auth.interface';

@Injectable()
export class UsersRepository {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
    // @InjectRepository(Order)
    // private readonly ordersRepository: Repository<Order>,
  ) {}

  async getUsers(): Promise<Omit<UserEntity, 'password'>[]> {
    const usuarios = await this.userRepository.find({ order: { name: 'ASC' } });
    if (usuarios.length === 0) {
      throw new NotFoundException('❌ No users found');
    }
    return usuarios.map(
      ({ password, ...userWithoutPassword }) => userWithoutPassword,
    );
  }

  async getById(id: string): Promise<Omit<UserEntity, 'password'>> {
    const usuario = await this.userRepository.findOne({
      where: { id: id },
      relations: ['orders'],
    });

    if (!usuario) {
      throw new NotFoundException(`❌ No user found with ID ${id} !!`);
    }
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password, ...userWithoutPassword } = usuario;
    return userWithoutPassword;
  }

  async getUserByEmail(email: string): Promise<UserEntity | null> {
    const usuario = await this.userRepository.findOne({
      where: { email },
    });

    return usuario;
  }

  async createUser(user: Omit<UserEntity, 'id'>): Promise<string> {
    const existing = await this.userRepository.findOneBy({ email: user.email });
    if (existing) {
      throw new ConflictException('❌ This email is already in use!!');
    }

    const newUser = this.userRepository.create(user);
    await this.userRepository.save(newUser);
    return newUser.id;
  }

  async putById(id: string, updateData: Partial<UserEntity>): Promise<string> {
    const user = await this.userRepository.findOneBy({ id });

    if (!user) {
      throw new NotFoundException(`❌ No users found  with id ${id} !!`);
    }

    const updatedUser = this.userRepository.merge(user, updateData);
    return id;
  }

  async deleteById(id: string): Promise<string> {
    const user = await this.userRepository.findOneBy({ id });

    if (!user) {
      throw new NotFoundException(`❌ Usuer with id ${id} not found!!!`);
    }

    await this.userRepository.remove(user);
    return id;
  }

  async userLogin({ email, password }: Auth): Promise<boolean> {
    const usuario = await this.userRepository.findOneBy({ email });
    if (!usuario || usuario.password === password) {
      throw new BadRequestException('❌ Credenciales inválidas');
    }
    return true;
  }
}
