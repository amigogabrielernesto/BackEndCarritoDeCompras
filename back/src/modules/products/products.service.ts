/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';
import { ProductsRepository } from './products.repository';

@Injectable()
export class ProductsService {
  constructor(private readonly productsRepository: ProductsRepository) {}

  getProducts() {
    return this.productsRepository.getProducts();
  }

  getProductById(id: string) {
    return this.productsRepository.getById(id);
  }

  createProduct(product) {
    return this.productsRepository.createProduct(product);
  }

  modifyProductById(id: string, product) {
    return this.productsRepository.putById(id, product);
  }

  deleteProductById(id: string) {
    return this.productsRepository.deleteById(id);
  }

  initialLoad() {
    return this.productsRepository.initialLoad();
  }
}
