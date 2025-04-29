import {
  Injectable,
  UnauthorizedException,
  ConflictException,
  ConsoleLogger,
} from '@nestjs/common';
import { UsersRepository } from '../users/users.repository';
import { User } from '../../entities/users.entity';
import { UserSignInDTO } from '../users/userSignIn.DTO';
import { UserSignUpDTO } from '../users/userSignUp.DTO';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { Role } from './roles.enum';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersRepository: UsersRepository,
    private readonly jwtService: JwtService,
  ) {}

  //--------------------------------------------------------------------------------------
  // email: string | undefined,
  // password: string | undefined,
  async userLogin({ email, password }: UserSignInDTO): Promise<object> {
    const user: User | null = await this.usersRepository.getUserByEmail(email);
    if (!user || !(await bcrypt.compare(password, user.password))) {
      throw new UnauthorizedException('Not valid Credentials');
    }

    let nivel = [Role.User];
    if (user.sexo === 'SuperAdmin') {
      nivel = [Role.SuperAdmin];
    } else if (user.isAdmin) {
      nivel = [Role.Admin];
    }

    const jwtPayLoad = {
      sub: user.id,
      id: user.id,
      email: user.email,
      roles: nivel,
    };

    console.log('jwtPayLoad:', jwtPayLoad);

    const access_token = this.jwtService.sign(jwtPayLoad);
    return { success: 'Logged Succesfully with token', access_token };
  }

  //--------------------------------------------------------------------------------------
  async userSignUp(nuevoUser: UserSignUpDTO) {
    const user: User | null = await this.usersRepository.getUserByEmail(
      nuevoUser.email,
    );
    if (user) {
      throw new ConflictException('The user already exists');
    }

    if (nuevoUser.password !== nuevoUser.confirmPassword) {
      throw new ConflictException('Passwords are not equals!!!');
    }
    const { confirmPassword, ...usuarioParaCrear } = nuevoUser;
    return await this.usersRepository.createUser(usuarioParaCrear);
  }

  async whoAmI(req): Promise<string> {
    const email = await req?.user?.email;
    console.log(req.user);
    if (!email) {
      return 'Nobody logged';
    } else {
      return email;
    }
  }
}
