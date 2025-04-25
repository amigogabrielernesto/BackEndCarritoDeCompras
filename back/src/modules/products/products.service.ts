/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';
import { ProductsRepository } from './products.repository';
import { Product } from '../../entities/products.entity';
import { ProductPutDTO } from './porductsPut.DTO';

@Injectable()
export class ProductsService {
  constructor(private readonly productsRepository: ProductsRepository) {}

  getProducts(
    page,
    limit,
  ): Promise<{
    page: number;
    limit: number;
    productos: Product[];
  }> {
    return this.productsRepository.getProducts(page, limit);
  }

  getProductById(id: string) {
    return this.productsRepository.getById(id);
  }

  createProduct(product) {
    return this.productsRepository.createProduct(product);
  }

  modifyProductById(id: string, product: ProductPutDTO) {
    return this.productsRepository.putById(id, product);
  }

  deleteProductById(id: string) {
    return this.productsRepository.deleteById(id);
  }

  initialLoad() {
    return this.productsRepository.initialLoad();
  }
}
