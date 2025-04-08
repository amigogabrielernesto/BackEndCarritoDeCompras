import * as fs from 'fs';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';
import { Product as ProductEntity } from '../../entities/products.entity';

@Injectable()
export class ProductsRepository {
  constructor(
    @InjectRepository(ProductEntity)
    private readonly productRepository: Repository<ProductEntity>,
  ) {}

  async getProducts(): Promise<ProductEntity[]> {
    const productos = await this.productRepository.find({
      order: { name: 'ASC' },
    });
    if (productos.length === 0) {
      throw new NotFoundException('❌ No Products found');
    }
    return productos;
  }

  async getById(id: string): Promise<ProductEntity> {
    const producto = await this.productRepository.findOneBy({ id });
    if (!producto) {
      throw new NotFoundException(`❌ Product with ID ${id} not found`);
    }
    return producto;
  }

  async createProduct(product: Omit<ProductEntity, 'id'>): Promise<string> {
    const existing = await this.productRepository.findOneBy({
      name: product.name,
    });
    if (existing) {
      throw new ConflictException('❌ This product is already exists!!');
    }

    const newProduct = this.productRepository.create(product);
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

    let data: Omit<ProductEntity, 'id'>[] = [];
    try {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      data = JSON.parse(rawData);
    } catch (error) {
      console.error('Error al parsear el JSON:', error);
      return 'error';
    }

    const registros = data.map((producto) => ({
      name: producto.name,
      description: producto.description,
      price: producto.price,
      stock: producto.stock,
      categoryName: producto.category,
    }));
    console.log('Valores registros de productos:', registros);
    //const valoresUnicos = Array.from(
    //   new Set(data.map((producto) => producto.category)),
    // );
    // const registros = categorias.map((name) => ({ name }));
    // console.log('Valores registros:', registros);

    await this.productRepository
      .createQueryBuilder()
      .insert()
      .into(ProductEntity)
      .values(registros)
      .orIgnore()
      .execute();

    return 'ok';
  }
}
