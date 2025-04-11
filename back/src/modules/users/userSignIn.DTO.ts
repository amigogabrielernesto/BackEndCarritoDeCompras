import { PickType } from '@nestjs/swagger';
import { UserDTO } from './users.DTO';

export class UserSignInDTO extends PickType(UserDTO, ['email', 'password']) {}
