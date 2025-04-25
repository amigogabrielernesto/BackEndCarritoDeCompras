import { PickType } from '@nestjs/swagger';
import { ProductPostDTO } from './productsPost.DTO';

export class ProductPutDTO extends PickType(ProductPostDTO, [
  'description',
  'price',
  'stock',
  'categoryId',
  'imgUrl',
]) {}
