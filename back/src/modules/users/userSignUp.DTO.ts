import { pwMatch } from 'src/decorators/passwordMatch';
import { Type } from 'class-transformer';
import {
  IsEmail,
  IsEmpty,
  IsNotEmpty,
  IsNumber,
  IsString,
  Length,
  Matches,
} from 'class-validator';
import { ownIsString } from 'src/decorators/stringValidator';
import { ApiProperty } from '@nestjs/swagger';

export class UserSignUpDTO {
  @IsNotEmpty({ message: 'The name is mandatory.' })
  @IsString({ message: 'The name must be text' })
  @Length(3, 80, { message: 'The name must have between 3 and 80 characteres' })
  @ApiProperty({
    description: 'The name must have between 3 and 80 characteres',
    example: 'gabriel',
  })
  name: string;

  @IsEmail({}, { message: 'The email must have a valid format.' })
  @IsNotEmpty({ message: 'The email is mandatory.' })
  @ApiProperty({
    description: 'The email must have a valid format',
    example: 'amigogabrielernesto@example.com',
  })
  email: string;

  @IsString({ message: 'The address should be text.' })
  @IsNotEmpty({ message: 'The address is mandatory.' })
  @Length(3, 80, {
    message: 'The address should have between 3 and 80 characteres.',
  })
  @ApiProperty({
    description: 'The address should have between 3 and 80 characteres',
    example: 'Belgrano 1485',
  })
  address: string;

  @Type(() => Number)
  @IsNumber({}, { message: 'The phone number must be a number.' }) //////////////////////////////////////////////////////////////////////////@IsNumberString()
  @IsNotEmpty({ message: 'The phone number is mandatory.' })
  @ApiProperty({
    description: 'The phone number must be a number',
    example: 44093627,
  })
  phone: number;

  @ownIsString(20, {
    message: 'The Country field smust have between 5 and 20 characters.',
  })
  @ApiProperty({
    description: 'The Country field smust have between 5 and 20 characters',
    example: 'Argentina',
  })
  country: string;

  @ownIsString(20, {
    message: 'The City field smust have between 5 and 20 characters.',
  })
  @ApiProperty({
    description: 'The City field smust have between 5 and 20 characters',
    example: 'Venado Tuerto',
  })
  city: string;

  @IsString({ message: 'The password must be a characters field .' })
  @IsNotEmpty({ message: 'The password could not blank.' })
  @Matches(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,15}$/,
    {
      message:
        'It should have between 8 and 15 characteres, having at least one lowercase, one uppercase, one number and one special character (!@#$%^&*).',
    },
  )
  @ApiProperty({
    description:
      'It should have between 8 and 15 characteres, having at least one lowercase, one uppercase, one number and one special character (!@#$%^&*).',
    example: 'Clave123%%',
  })
  password: string;

  @IsString({ message: 'The password must be a characters field .' })
  @pwMatch('password', { message: 'Passwords do not match' })
  @ApiProperty({
    description:
      'It should have between 8 and 15 characteres, having at least one lowercase, one uppercase, one number and one special character (!@#$%^&*).',
    example: 'TEmporal2025$$',
  })
  confirmPassword: string;

  @IsEmpty()
  isAdmin: boolean;
}
