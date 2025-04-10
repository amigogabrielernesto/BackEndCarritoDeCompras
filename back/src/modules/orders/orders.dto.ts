/* eslint-disable @typescript-eslint/no-unsafe-call */
import {
  ArrayMinSize,
  IsArray,
  IsNotEmpty,
  IsUUID,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

export class ProductoDTO {
  @IsUUID()
  @IsNotEmpty({ message: 'the product ID is mandatory' })
  id: string;
}

export class OrderDto {
  @IsUUID()
  @IsNotEmpty({ message: 'The UserID is mandatory.' })
  userId: string;

  @IsArray({ message: 'Products should an array.' })
  @ArrayMinSize(1, { message: 'The array should have 1 product.' })
  @ValidateNested({ each: true })
  @Type(() => ProductoDTO)
  products: ProductoDTO[];
}
