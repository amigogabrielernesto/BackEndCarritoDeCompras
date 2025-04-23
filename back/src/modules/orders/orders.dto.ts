/* eslint-disable @typescript-eslint/no-unsafe-call */
import {
  ArrayMinSize,
  IsArray,
  IsNotEmpty,
  IsUUID,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class ProductoDTO {
  @IsUUID()
  @IsNotEmpty({ message: 'the product ID is mandatory' })
  @ApiProperty({
    description: 'The Product ID in the formt of IIID',
    example: 'fe6d1baf-8e51-4302-a8fe-7b69123db5f4',
  })
  id: string;
}

export class OrderDto {
  @IsUUID()
  @IsNotEmpty({ message: 'The UserID is mandatory.' })
  @ApiProperty({
    description: 'The UerID in the formt of IIID',
    example: 'fe6d1baf-8e51-4302-a8fe-7b69123db5f4',
  })
  userId: string;

  @IsArray({ message: 'Products should an array.' })
  @ArrayMinSize(1, { message: 'The array should have 1 product.' })
  @ValidateNested({ each: true })
  @Type(() => ProductoDTO)
  @ApiProperty({
    description: 'This should an array of Product ID  in the format of IIID',
    example: 'fe6d1baf-8e51-4302-a8fe-7b69123db5f4',
  })
  products: ProductoDTO[];
}
