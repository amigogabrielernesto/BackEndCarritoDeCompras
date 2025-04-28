import * as fs from 'fs';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import {
  Injectable,
  NotFoundException,
  ConflictException,
  InternalServerErrorException,
} from '@nestjs/common';
import {
  Product,
  Product as ProductEntity,
} from '../../entities/products.entity';
import { Category as CategoryEntity } from '../../entities/categories.entity';
import { CategoriesRepository } from '../categories/categories.repository';
import { ProductPostDTO } from './productsPost.DTO';
import { Product as IProduct } from './product.interface';
import { prodCargaInicial } from '../../assets/archivoCargaInicial';
import { ProductPutDTO } from './porductsPut.DTO';

@Injectable()
export class ProductsRepository {
  constructor(
    @InjectRepository(ProductEntity)
    private readonly productRepository: Repository<ProductEntity>,
    private readonly categoryRepository: CategoriesRepository,
  ) {}

  async getProducts(
    page: number,
    limit: number,
  ): Promise<{
    page: number;
    limit: number;
    productos: ProductEntity[];
  }> {
    const skip = (page - 1) * limit;
    const [productos, total] = await this.productRepository.findAndCount({
      skip,
      take: limit,
      relations: ['category'],
      order: { name: 'ASC' },
    });

    if (!productos) {
      throw new NotFoundException('❌ No Products found');
    }
    return { page, limit, productos };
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

  async putById(id: string, product: ProductPutDTO): Promise<string> {
    const prodBuscado = await this.productRepository.findOneBy({ id });

    if (!prodBuscado) {
      throw new NotFoundException(`❌ No Product found  with id ${id} !!`);
    }

    const categoria = await this.categoryRepository.getCategoryById(
      product.categoryId,
    );
    if (!categoria) {
      throw new NotFoundException(`❌ Category ID ${id} does not exist.  !!`);
    }

    const updatedProduct = this.productRepository.merge(prodBuscado, product);
    await this.productRepository.save(updatedProduct);
    return id;
  }

  async putImgUrl0ById(id: string, imgUrl: string): Promise<string> {
    const prodBuscado = await this.productRepository.findOneBy({ id });
    if (!prodBuscado) {
      throw new NotFoundException(`❌ No Product found  with id ${id} !!`);
    }

    prodBuscado.imgUrl = imgUrl;
    await this.productRepository.save(prodBuscado);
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
    const lenData = prodCargaInicial.length;
    let qty = 0;
    for (const prod of prodCargaInicial) {
      const existing = await this.productRepository.findOneBy({
        name: prod.name,
      });

      console.log('lectura de los porducto:', prod);

      if (existing) {
        console.log(
          `Product Name already exists ${prod.name}. It will not be added`,
        );
        continue;
      }

      const category = await this.categoryRepository.getCategoryByName(
        prod.category,
      );
      console.log(category);
      if (!category) {
        console.log(
          `Category ID ${prod.category} not found for ${prod.name} . It will not be added`,
        );
        continue;
      }

      const newProduct = new Product();
      newProduct.name = prod.name;
      newProduct.description = prod.description;
      newProduct.price = prod.price;
      newProduct.stock = prod.stock;
      newProduct.category = category;

      try {
        const producto = this.productRepository.create(newProduct);
        await this.productRepository.save(producto);
        console.log('Producto agregado: ', producto.name, producto.category.id);
        qty++;
      } catch (err) {
        throw new InternalServerErrorException(
          `Error al crear el producto en la base de datos. Se cancela el proceso completo. ${err}`,
        );
      }
    }

    if (lenData !== qty) {
      throw new ConflictException(
        `Solo se crearon ${qty} de los ${lenData} que tenia el archivo de carga inicial`,
      );
    }

    return `Cantidad de Productos agregados:  ${qty}`;
  }
}
