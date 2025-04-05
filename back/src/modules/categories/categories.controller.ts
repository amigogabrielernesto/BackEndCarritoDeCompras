/* eslint-disable prettier/prettier */
import { Controller, Get, Post, HttpCode } from '@nestjs/common';
import { CategoriesService } from './categories.service';
import { Category } from 'src/entities/categories.entity';

@Controller('categories')
export class CategoriesController {
  constructor(private readonly categoriesService: CategoriesService) {}

  @Get()
  @HttpCode(200)
  getCategories(): Promise<Category[]> {
    return this.categoriesService.getAllCategories();
  }

  @Post('seeder')
  @HttpCode(201)
  inicitialLoad() {
    return this.categoriesService.cargaInicialCategorias();
  }
}
