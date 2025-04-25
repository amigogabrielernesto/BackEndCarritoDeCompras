import * as fs from 'fs';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import {
  Product,
  Product as ProductEntity,
} from '../../entities/products.entity';
import { Category as CategoryEntity } from '../../entities/categories.entity';
import { CategoriesRepository } from '../categories/categories.repository';
import { ProductPostDTO } from './productsPost.DTO';
import { Product as IProduct } from './product.interface';

@Injectable()
export class ProductsRepository {
  constructor(
    @InjectRepository(ProductEntity)
    private readonly productRepository: Repository<ProductEntity>,
    private readonly categoryRepository: CategoriesRepository,
  ) {}

  async getProducts(): Promise<ProductEntity[]> {
    const productos = await this.productRepository.find({
      relations: ['category'],
      order: { name: 'ASC' },
    });
    if (productos.length === 0) {
      throw new NotFoundException('❌ No Products found');
    }
    return productos;
  }

  async getById(id: string): Promise<ProductEntity> {
    const producto = await this.productRepository.findOne({
      where: { id },
      relations: ['category'],
    });
    if (!producto) {
      throw new NotFoundException(`❌ Product with ID ${id} not found`);
    }
    return producto;
  }

  async createProduct(product: ProductPostDTO): Promise<string> {
    const existing = await this.productRepository.findOneBy({
      name: product.name,
    });
    if (existing) {
      throw new ConflictException('❌ This product is already exists!!');
    }

    const category = await this.categoryRepository.getCategoryById(
      product.categoryId,
    );

    if (!category) {
      throw new NotFoundException('❌ This category does not exist!!');
    }

    const newProduct = new Product();
    newProduct.name = product.name;
    newProduct.description = product.description;
    newProduct.price = product.price;
    newProduct.stock = product.stock;
    newProduct.imgUrl = product.imgUrl;
    newProduct.category = category;

    const producto = this.productRepository.create(newProduct);
    console.log(producto);
    await this.productRepository.save(newProduct);
    return newProduct.id;
  }

  async putById(
    id: string,
    productData: Partial<ProductEntity>,
  ): Promise<string> {
    const product = await this.productRepository.findOneBy({ id });

    if (!product) {
      throw new NotFoundException(`❌ No Product found  with id ${id} !!`);
    }

    const updatedProduct = this.productRepository.merge(product, productData);
    await this.productRepository.save(updatedProduct);
    return id;
  }

  async deleteById(id: string): Promise<string> {
    const product = await this.productRepository.findOneBy({ id });

    if (!product) {
      throw new NotFoundException(`❌ Product with id ${id} not found!!!`);
    }

    await this.productRepository.remove(product);
    return id;
  }

  async initialLoad(): Promise<string> {
    const filePath =
      'C:/Users/amigo/OneDrive/Documentos/GitHub/PM4BE-amigogabrielernesto/back/src/assets/archivoCargaInicial.js';
    const rawData = fs.readFileSync(filePath, 'utf-8');

    let data: Omit<IProduct, 'id'>[] = [];
    try {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      data = JSON.parse(rawData);
    } catch (error) {
      console.error('Error al parsear el JSON:', error);
      return 'error';
    }

    for (const prod of data) {
      const category = await this.categoryRepository.getCategoryByName(
        prod.category,
      );

      console.log(category);
      if (!category) {
        throw new Error(`Category ID not found for ${prod.category}`);
      }

      const newProduct = new Product();
      newProduct.name = prod.name;
      newProduct.description = prod.description;
      newProduct.price = prod.price;
      newProduct.stock = prod.stock;
      newProduct.category = category;

      const producto = this.productRepository.create(newProduct);
      await this.productRepository.save(producto);
      console.log('Producto agregado: ', producto.name, producto.category.id);
    }

    return 'productos agregados';
  }
}
