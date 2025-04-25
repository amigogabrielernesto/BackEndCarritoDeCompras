import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, Length, IsUUID } from 'class-validator';

export class CategoriesDTO {
  @IsUUID()
  @ApiProperty({
    description: 'CategoryId should be a valid UUID code',
    example: '434478db-0310-489d-aeeb-87fd5b015d52',
  })
  id: string;
  @IsNotEmpty({ message: 'The Category name is mandatory.' })
  @IsString({ message: 'The Category name must be text' })
  @Length(5, 50, {
    message: 'The Category name must have between 5 and 50 characteres',
  })
  @ApiProperty({
    description: 'The Category name must have between 5 and 50 characteres',
    example: 'mouse',
  })
  name: string;
}
