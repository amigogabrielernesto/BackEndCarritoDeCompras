/* eslint-disable prettier/prettier */
import { Injectable } from "@nestjs/common"
import { ProductsRepository } from "./products.repository";

@Injectable()
export class ProductsService {
    constructor(private productsRepository: ProductsRepository) {}
    
    getProducts() {
        return this.productsRepository.getProducts();
    }
    
    getProductById(id: number) {
        return this.productsRepository.getById(id);
    }
        
    createProduct(product) {
        return this.productsRepository.createProduct(product);
    }

    modifyProductById(id: number, product) {
        return this.productsRepository.putById(id, product);
    }
    
    deleteProductById(id: number) {
        return this.productsRepository.deleteById(id);
    }
}

