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
    example: '38a7374d-bd18-4664-a29a-aca6674cfd04',
  })
  userId: string;

  @IsArray({ message: 'Products should be an array.' })
  @ArrayMinSize(1, { message: 'The array, at least, should have 1 product.' })
  @ValidateNested({ each: true })
  @Type(() => ProductoDTO)
  @ApiProperty({
    type: ProductoDTO,
    isArray: true,
    description: 'This should be an array of Product ID  in the format of IIID',
    example: [
      {
        id: '9ce87970-f4da-450f-b321-7e3ecdaf6d54',
      },
      {
        id: '8e83435a-a625-492d-bda6-c8c7312f1901',
      },
      {
        id: '159ca440-e32e-4782-a9d9-0822b1795988',
      },
      {
        id: 'f9150c07-210c-4a13-8c9d-21f6c9252bfa',
      },
    ],
  })
  products: ProductoDTO[];
}
