/* eslint-disable prettier/prettier */
import {
  Controller,
  Get,
  Post,
  HttpCode,
  ParseUUIDPipe,
  Param,
} from '@nestjs/common';
import { CategoriesService } from './categories.service';
import { Category } from '../../entities/categories.entity';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('Products Categories')
@Controller('categories')
export class CategoriesController {
  constructor(private readonly categoriesService: CategoriesService) {}

  @Get()
  @HttpCode(200)
  getCategories(): Promise<Category[]> {
    return this.categoriesService.getCategories();
  }

  @Post('seeder')
  @HttpCode(201)
  addCategories() {
    return this.categoriesService.addCategories();
  }

  //==============================================
  @Get('name/:name')
  @HttpCode(200)
  getCategoryByName(@Param('name') name: string): Promise<Category | null> {
    return this.categoriesService.getCategoryByName(name);
  }

  @Get(':id')
  @HttpCode(200)
  getCategoryById(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<Category | null> {
    return this.categoriesService.getCategoryById(id);
  }
}
