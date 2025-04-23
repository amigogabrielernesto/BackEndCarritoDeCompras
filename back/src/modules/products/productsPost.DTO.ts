import { ApiProperty } from '@nestjs/swagger';
import {
  IsInt,
  IsUrl,
  IsOptional,
  IsNotEmpty,
  IsNumber,
  IsPositive,
  IsString,
  Length,
  IsUUID,
} from 'class-validator';

export class ProductPostDTO {
  @IsNotEmpty({ message: 'The name is mandatory.' })
  @IsString({ message: 'The name must be text' })
  @Length(5, 50, { message: 'The name must have between 5 and 50 characteres' })
  @ApiProperty({
    description: 'The name must have between 5 and 50 characteres',
    example: 'Logitech G502 Pro',
  })
  name: string;

  @IsNotEmpty({ message: 'The detailed description is mandatory.' })
  @IsString({ message: 'The detailed  description must be text' })
  @Length(10, 250, {
    message:
      'The detailed description must have between 10 and 250 characteres',
  })
  @ApiProperty({
    description: 'The description must have between 10 and 250 characteres',
    example: 'The best smartphone in the world',
  })
  description: string;

  @IsNumber(
    { allowNaN: false, allowInfinity: false },
    { message: 'The price should be a decimal number.' },
  )
  @IsNotEmpty({ message: 'The price is mandatory.' })
  @IsPositive({ message: 'The price should be a positive number.' })
  @ApiProperty({
    description: 'The price should be a positive decimal number',
    example: 19.99,
    type: 'number',
  })
  price: number;

  @IsInt({ message: 'The stock is mandatory and in integer number.' })
  @IsPositive({ message: 'The stock should be a positive integer number.' })
  @ApiProperty({
    description: 'The stock should be a positive integer number',
    example: 123,
    type: 'integer',
  })
  stock: number;

  @IsOptional()
  @IsString({ message: 'The URL should be text' })
  @IsUrl({}, { message: 'The URL should be a valid URL' })
  @ApiProperty({
    description: 'Product picture valid URL',
    example: 'https://fakeimg.pl/300x200/?text=Sin+foto&font=lobster',
    default: 'https://fakeimg.pl/300x200/?text=Sin+foto&font=lobster',
  })
  imgUrl: string = 'https://fakeimg.pl/300x200/?text=Sin+foto&font=lobster';

  @ApiProperty({
    description: 'CategoryId should a valid UUID code',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  @IsUUID()
  categoryId: string;
}
