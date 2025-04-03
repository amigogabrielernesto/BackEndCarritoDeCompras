/* eslint-disable prettier/prettier */
import {Controller, Get, Post, Put, Delete, Body, Param, Query,  HttpCode} from '@nestjs/common';
import {ProductsService} from './products.service';
import { Product } from './product.interface';

@Controller('products')
export class ProductsController {
    constructor(private readonly productsService: ProductsService) {}

    @Get()
    @HttpCode(200)
    getProducts(
        @Query('page') page: string = '1', 
        @Query('limit') limit: string = '5' 
    ): Promise<Product[]> {
        return this.productsService.getProducts();
    }

    @Get(':id')
    @HttpCode(200)
    getProductById(@Param('id') id:string): Promise<Product> {
        return this.productsService.getProductById(Number(id));
    }

    @Post()
    @HttpCode(201)
    createProduct(@Body() product: Omit<Product, 'id'>): Promise<number> {
        return this.productsService.createProduct(product);
    }
    
    @Put(':id')
    @HttpCode(200)
    modifyProductById(@Param('id') id:string, @Body() product): Promise<number> {
        return this.productsService.modifyProductById(Number(id), product);
    }
    @Delete(':id')
    @HttpCode(200)
    deleteProductById(@Param('id') id:string): Promise<number> {
        return this.productsService.deleteProductById(Number(id));
    }
}