import { PickType } from '@nestjs/swagger';
import { UserSignUpDTO } from './userSignUp.DTO';

export class UserSignInDTO extends PickType(UserSignUpDTO, [
  'email',
  'password',
]) {}
