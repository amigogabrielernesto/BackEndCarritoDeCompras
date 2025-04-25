/* eslint-disable prettier/prettier */
import {
  Controller,
  Get,
  Post,
  HttpCode,
  ParseUUIDPipe,
  Param,
  UseGuards,
  Body,
} from '@nestjs/common';
import { CategoriesService } from './categories.service';
import { Category } from '../../entities/categories.entity';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AuthGuard } from '../auth/auth.guards';
import { CategoriesDTO } from './categories.DTO';
import { CategoriesAddOneDTO } from './categories.addOne.DTO';

@ApiTags('Products Categories')
@Controller('categories')
export class CategoriesController {
  constructor(private readonly categoriesService: CategoriesService) {}

  @Get()
  @HttpCode(200)
  getCategories(): Promise<Category[]> {
    return this.categoriesService.getCategories();
  }

  @Post()
  @HttpCode(201)
  @UseGuards(AuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Category creation' })
  addOneCategory(@Body() categoria: CategoriesAddOneDTO): Promise<string> {
    return this.categoriesService.addOneCategory(categoria.name);
  }

  @Post('seeder')
  @HttpCode(201)
  addCategories() {
    return this.categoriesService.addCategories();
  }

  //==============================================
  @Get('name/:name')
  @HttpCode(200)
  @ApiOperation({
    summary: 'Buscar el ID de una Categoria por nombre.',
  })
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
