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
  ParseUUIDPipe,
  ParseIntPipe,
  DefaultValuePipe,
} from '@nestjs/common';

import { ProductsService } from './products.service';
import { Product as ProductEntity } from '../../entities/products.entity';
import { ProductPostDTO } from './productsPost.DTO';
import { AuthGuard } from '../auth/auth.guards';
import { RolesGuard } from 'src/guards/roles.guard';
import { ApiBearerAuth, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { Roles } from 'src/decorators/roles.decorator';
import { Role } from '../auth/roles.enum';
import { ProductPutDTO } from './porductsPut.DTO';

@Controller('products')
export class ProductsController {
  productService: any;
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  @HttpCode(200)
  @ApiOperation({ summary: 'Paginated report with Products created in the DB' })
  @ApiResponse({
    status: 404,
    description: 'There are no Products defined in the database',
  })
  getProducts(
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('limit', new DefaultValuePipe(5), ParseIntPipe) limit: number,
  ) {
    return this.productsService.getProducts(page, limit);
  }

  @Get(':id')
  @HttpCode(200)
  @ApiBearerAuth()
  getProductById(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<ProductEntity> {
    return this.productsService.getProductById(id);
  }

  @Post()
  @HttpCode(201)
  @Roles(Role.Admin)
  @UseGuards(AuthGuard, RolesGuard)
  @ApiBearerAuth()
  createProduct(@Body() product: ProductPostDTO): Promise<string> {
    return this.productsService.createProduct(product);
  }

  @Put(':id')
  @HttpCode(200)
  @Roles(Role.Admin)
  @UseGuards(AuthGuard, RolesGuard)
  @ApiBearerAuth()
  modifyProductById(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() product: ProductPutDTO,
  ): Promise<string> {
    return this.productsService.modifyProductById(id, product);
  }

  @Delete(':id')
  @HttpCode(200)
  @UseGuards(AuthGuard)
  @ApiBearerAuth()
  deleteProductById(@Param('id', ParseUUIDPipe) id: string): Promise<string> {
    return this.productsService.deleteProductById(id);
  }

  @Post('seeder')
  @HttpCode(201)
  initialLoad(): Promise<string> {
    return this.productsService.initialLoad();
  }
}
