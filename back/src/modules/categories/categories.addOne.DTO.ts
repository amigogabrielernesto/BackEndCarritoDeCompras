import { PickType } from '@nestjs/swagger';
import { CategoriesDTO } from './categories.DTO';

export class CategoriesAddOneDTO extends PickType(CategoriesDTO, ['name']) {}
