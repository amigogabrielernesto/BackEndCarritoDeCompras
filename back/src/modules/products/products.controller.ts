/* eslint-disable prettier/prettier */
import {Controller, Get} from '@nestjs/common';
import {ProductsService} from './products.service';

@Controller('Products')
export class ProductsController {
constructor(private readonly ProductsService: ProductsService) {}

    @Get()
    getProducts() {
        return this.ProductsService.getProducts();
    }
}