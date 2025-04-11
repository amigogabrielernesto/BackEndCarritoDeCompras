import { Type } from 'class-transformer';
import {
  IsEmail,
  IsNotEmpty,
  IsNumber,
  IsString,
  Length,
  Matches,
} from 'class-validator';

export class UserSignUpDTO {
  @IsNotEmpty({ message: 'The name is mandatory.' })
  @IsString({ message: 'The name must be text' })
  @Length(3, 80, { message: 'The name must have between 3 and 80 characteres' })
  name: string;

  @IsEmail({}, { message: 'The email must have a valid format.' })
  @IsNotEmpty({ message: 'The email is mandatory.' })
  email: string;

  @IsString({ message: 'The address should be text.' })
  @IsNotEmpty({ message: 'The address is mandatory.' })
  @Length(3, 80, {
    message: 'The address should have between 3 and 80 characteres.',
  })
  address: string;

  @Type(() => Number)
  @IsNumber({}, { message: 'The phone number must be a number.' }) //////////////////////////////////////////////////////////////////////////@IsNumberString()
  @IsNotEmpty({ message: 'The phone number is mandatory.' })
  phone: number;

  @IsString({ message: 'The country should be text.' })
  @IsNotEmpty({ message: 'The coutry is mandatory.' })
  @Length(5, 20, {
    message: 'The country should have between 5 and 20 characteres.',
  })
  country: string;

  @IsString({ message: 'The city should be text.' })
  @IsNotEmpty({ message: 'The city is mandatory.' })
  @Length(5, 20, {
    message: 'The cityy should have between 5 and 20 characteres.',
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
  password: string;

  @IsString({ message: 'The password must be a characters field .' })
  @IsNotEmpty({ message: 'The password could not blank.' })
  @Matches(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,15}$/,
    {
      message:
        'It should have between 8 and 15 characteres, having at least one lowercase, one uppercase, one number and one special character (!@#$%^&*).',
    },
  )
  password2: string;
}
