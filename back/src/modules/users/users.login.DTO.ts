import { PickType } from '@nestjs/swagger';
import { UserDTO } from './users.DTO';

export class LoginUserDto extends PickType(UserDTO, ['email', 'password']) {}
