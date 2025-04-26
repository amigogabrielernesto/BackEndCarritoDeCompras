import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, Length, IsUUID } from 'class-validator';
import { OwnIsString } from 'src/decorators/stringValidator';

export class CategoriesDTO {
  @IsUUID()
  @ApiProperty({
    description: 'CategoryId should be a valid UUID code',
    example: '434478db-0310-489d-aeeb-87fd5b015d52',
  })
  id: string;

  @OwnIsString(50, {
    message:
      'The Category is mandatory and must be text between 5 and 50 characters long',
  })
  @ApiProperty({
    description: 'The Category name must have between 5 and 50 characteres',
    example: 'mouse',
  })
  name: string;
}
