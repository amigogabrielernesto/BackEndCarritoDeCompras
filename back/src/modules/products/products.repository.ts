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
import { Category as CategoryEntity } from '../../entities/categories.entity';
import { Category as ICategory } from '../categories/categories.interface';

@Injectable()
export class ProductsRepository {
  constructor(
    @InjectRepository(ProductEntity)
    private readonly productRepository: Repository<ProductEntity>,
    @InjectRepository(CategoryEntity)
    private readonly categoryRepository: Repository<CategoryEntity>,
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
    console.log(updatedProduct);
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

    const newProducts: ProductEntity[] = [];

    for (const prod of data) {
      const category = await this.categoryRepository.findOneBy({
        name: prod.category.name,
      });

      if (!category) {
        throw new Error(`Category not found for ${prod.category.name}`);
      }

      const newProduct = this.productRepository.create({ ...prod, category });
      newProducts.push(newProduct);
    }

    await this.productRepository.save(newProducts);
    console.log('Productos agregados');
    return 'productos agregados';
  }
}

// console.log(catObj);

// await Promise.all(
//   data.map(async (producto) => {
//     const catProducto = catObj.find(
//       (cat) => cat.name === producto.category.name,
//     );

//     console.log(catProducto);
//     if (!catProducto) {
//       throw new Error(`Category not found for ${producto.name}`);
//     }

//     const product = new ProductEntity();
//     product.name = producto.name;
//     product.description = producto.description;
//     product.price = producto.price;
//     product.stock = producto.stock;
//     product.category = catProducto;

//     await this.productRepository
//       .createQueryBuilder()
//       .insert()
//       .into(ProductEntity)
//       .values(product)
//       .orUpdate(['description', 'price', 'stock'], ['name'])
//       .execute();
//   }),
// );
