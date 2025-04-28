import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import {
  Injectable,
  NotFoundException,
  ConflictException,
  InternalServerErrorException,
} from '@nestjs/common';
import { User as UserEntity } from '../../entities/users.entity';
import { UserSignUpDTO } from '../users/userSignUp.DTO';
import * as bcrypt from 'bcrypt';
import { UserPutDTO } from './userPut.DTO';

@Injectable()
export class UsersRepository {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
    // @InjectRepository(Order)
    // private readonly ordersRepository: Repository<Order>,
  ) {}

  async getUsers(
    page: number,
    limit: number,
  ): Promise<{
    page: number;
    limit: number;
    usuarios: Omit<UserEntity, 'password' | 'isAdmin'>[];
  }> {
    const skip = (page - 1) * limit;
    const [usuarios, total] = await this.userRepository.findAndCount({
      skip,
      take: limit,
      order: { name: 'ASC' },
    });

    if (!usuarios) {
      throw new NotFoundException('❌ No users found');
    }

    const usuariosSinClave = usuarios.map(
      ({ password, isAdmin, ...resto }) => resto,
    );

    return { page, limit, usuarios: usuariosSinClave };
  }

  async getById(id: string): Promise<Omit<UserEntity, 'password' | 'isAdmin'>> {
    const usuario = await this.userRepository.findOne({
      where: { id: id },
      relations: ['orders'],
    });

    if (!usuario) {
      throw new NotFoundException(`❌ No user found with ID ${id} !!`);
    }
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password, isAdmin, ...userWithoutPassword } = usuario;
    return userWithoutPassword;
  }

  async getUserByEmail(email: string): Promise<UserEntity | null> {
    const usuario = await this.userRepository.findOne({
      where: { email },
    });

    return usuario;
  }

  async createUser(
    user: Omit<UserSignUpDTO, 'confirmPassword'>,
  ): Promise<Omit<UserEntity, 'password'>> {
    const existing = await this.userRepository.findOneBy({ email: user.email });
    if (existing) {
      throw new ConflictException('❌ This email is already in use!!');
    }

    const hash = await bcrypt.hash(user.password, 10);
    if (!hash) {
      throw new InternalServerErrorException('Problem with the bcrypt library');
    }

    const newUser = { ...user, password: hash };
    this.userRepository.create(newUser);
    const usuarioCreado = await this.userRepository.save(newUser);
    const { password, ...userSinPass } = usuarioCreado;
    return userSinPass;
  }

  async putById(id: string, updateData: UserPutDTO, req): Promise<string> {
    const user = await this.userRepository.findOneBy({ id });

    if (!user) {
      throw new NotFoundException(`❌ No users found  with id ${id} !!`);
    }

    if (!req.user.roles.includes('admin') && req.user.id !== id) {
      throw new NotFoundException(
        `You can not update User data for a different user.`,
      );
    }

    const usuario = await this.getUserByEmail(updateData.email);
    if (usuario && usuario.id !== id) {
      throw new ConflictException(
        `❌ Email already in use: ${usuario.email} !!`,
      );
    }

    const hash = await bcrypt.hash(updateData.password, 10);
    if (!hash) {
      throw new InternalServerErrorException('Problem with the bcrypt library');
    }

    updateData.password = hash;
    const mergeUser = this.userRepository.merge(user, updateData);
    await this.userRepository.save(mergeUser);
    return id + ' was updated';
  }

  async deleteById(id: string, req): Promise<string> {
    const user = await this.userRepository.findOne({
      where: { id: id },
      relations: ['orders'],
    });

    if (!user) {
      throw new NotFoundException(`❌ Usuer with id ${id} not found!!!`);
    }
    //console.log('usuario logueado:', req.user);

    if (!req.user.roles.includes('admin') && req.user.id !== id) {
      throw new NotFoundException(
        `You can not delete a User account of a different user.`,
      );
    }
    await this.userRepository.remove(user);
    return id;
  }

  //---------------------------------------------------------------------------
  async promoteToAdmin(id: string): Promise<string> {
    const user = await this.userRepository.findOneBy({ id });

    if (!user) {
      throw new NotFoundException(`❌ No users found  with id ${id} !!`);
    }

    if (user.isAdmin) {
      throw new NotFoundException(
        `❌ User with id ${id} already has the Admin role !!`,
      );
    }

    const updatedUser = { ...user, isAdmin: true };
    await this.userRepository.save(updatedUser);
    return id + ' Ahora tiene el role Admin';
  }
}
