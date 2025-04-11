import {
  Injectable,
  UnauthorizedException,
  ConflictException,
  InternalServerErrorException,
} from '@nestjs/common';
import { UsersRepository } from '../users/users.repository';
import { User } from '../../entities/users.entity';
import { UserSignInDTO } from '../users/userSignIn.DTO';
import { UserSignUpDTO } from '../users/userSignUp.DTO';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(private readonly usersRepository: UsersRepository) {}

  async userLogin({ email, password }: UserSignInDTO): Promise<string> {
    const user: User | null = await this.usersRepository.getUserByEmail(email);
    if (!user || !(await bcrypt.compare(password, user.password))) {
      throw new UnauthorizedException('Not valid Credentials');
    }
    return 'login Succesful';
  }

  async userSignUp(nuevoUser: UserSignUpDTO) {
    const user: User | null = await this.usersRepository.getUserByEmail(
      nuevoUser.email,
    );
    if (user) {
      throw new ConflictException('The user already exists');
    }

    if (nuevoUser.password !== nuevoUser.password2) {
      throw new ConflictException('Passwords are not equals!!!');
    }
    const { password2, ...usuarioParaCrear } = nuevoUser;
    return await this.usersRepository.createUser(usuarioParaCrear);
  }
}
