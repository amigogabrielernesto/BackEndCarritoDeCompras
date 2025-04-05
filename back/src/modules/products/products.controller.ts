/* eslint-disable prettier/prettier */
import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  HttpCode,
  UseGuards,
} from '@nestjs/common';
import { ProductsService } from './products.service';
import { ProductsDbService } from './products.DbService';
import { Product } from './product.interface';
import { AuthGuard } from '../auth/auth.guards';

@Controller('products')
export class ProductsController {
  constructor(
    private readonly productsService: ProductsService,
    private readonly productsDbService: ProductsDbService,
  ) {}

  @Get()
  @HttpCode(200)
  getProducts(
    @Query('page') page: string = '1',
    @Query('limit') limit: string = '5',
  ): Promise<Product[]> {
    console.log('page', page, 'y limit', limit);
    return this.productsService.getProducts();
  }

  @Get(':id')
  @HttpCode(200)
  getProductById(@Param('id') id: string): Promise<Product> {
    return this.productsService.getProductById(Number(id));
  }

  @Post()
  @HttpCode(201)
  @UseGuards(AuthGuard)
  createProduct(@Body() product: Omit<Product, 'id'>): Promise<number> {
    return this.productsService.createProduct(product);
  }

  @Put(':id')
  @HttpCode(200)
  @UseGuards(AuthGuard)
  modifyProductById(@Param('id') id: string, @Body() product): Promise<number> {
    return this.productsService.modifyProductById(Number(id), product);
  }
  @Delete(':id')
  @HttpCode(200)
  @UseGuards(AuthGuard)
  deleteProductById(@Param('id') id: string): Promise<number> {
    return this.productsService.deleteProductById(Number(id));
  }

  @Post('seeder')
  @HttpCode(201)
  inicitialLoad(): Promise<string> {
    return this.productsDbService.cargaInicialProductos();
  }
}
