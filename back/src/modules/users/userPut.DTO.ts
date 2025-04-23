import { PickType } from '@nestjs/swagger';
import { UserSignUpDTO } from './userSignUp.DTO';

export class UserPutDTO extends PickType(UserSignUpDTO, [
  'name',
  'address',
  'city',
  'country',
  'phone',
]) {}
