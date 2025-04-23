import * as fs from 'fs';
import { InjectRepository } from '@nestjs/typeorm';
import { EntityRepository, Repository } from 'typeorm';
import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import { Product } from '../products/product.interface';
import { Category as CategoryEntity } from '../../entities/categories.entity';

@Injectable()
export class CategoriesRepository {
  constructor(
    @InjectRepository(CategoryEntity)
    private readonly categoryRepository: Repository<CategoryEntity>,
  ) {}

  async getCategories(): Promise<CategoryEntity[]> {
    const categorias = await this.categoryRepository.find({
      order: { name: 'ASC' },
    });

    if (categorias.length === 0) {
      throw new NotFoundException('❌ No Categories found');
    }
    return categorias;
  }

  async getCategoryById(id: string): Promise<CategoryEntity | null> {
    const categoria = await this.categoryRepository.findOne({
      where: { id },
    });

    if (!categoria) {
      throw new NotFoundException('❌ No Categories found');
    }
    return categoria;
  }

  async getCategoryByName(name: string): Promise<CategoryEntity> {
    const categoria = await this.categoryRepository.findOne({
      where: { name },
    });

    if (!categoria) {
      throw new NotFoundException('❌ No Categories found');
    }
    return categoria;
  }

  async addCategories(): Promise<string> {
    console.log('en repositorio');
    const filePath =
      'C:/Users/amigo/OneDrive/Documentos/GitHub/PM4BE-amigogabrielernesto/back/src/assets/archivoCargaInicial.js';
    const rawData = fs.readFileSync(filePath, 'utf-8');

    let data: Omit<Product, 'id'>[] = [];
    try {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      data = JSON.parse(rawData);
    } catch (error) {
      console.error('Error al parsear el JSON:', error);
      return 'error al parsear el JSON';
    }

    const registros = data.map((producto) => ({ name: producto.category }));
    console.log('Valores registros:', registros);

    await this.categoryRepository
      .createQueryBuilder()
      .insert()
      .into(CategoryEntity)
      .values(registros)
      .orIgnore()
      .execute();

    return 'Categories added';
  }
}
