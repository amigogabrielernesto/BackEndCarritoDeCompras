import * as fs from 'fs';
import { Injectable } from '@nestjs/common';
import { Product } from '../products/product.interface';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Category } from '../../entities/categories.entity';
//import { CategoriesRepository } from './categories.repository';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category)
    private categoriesRepository: Repository<Category>,
  ) {}

  async getAllCategories(): Promise<Category[]> {
    const categorias = await this.categoriesRepository.find({
      order: { name: 'ASC' },
    });
    return categorias;
  }

  async cargaInicialCategorias() {
    const filePath =
      'C:/Users/amigo/OneDrive/Documentos/GitHub/PM4BE-amigogabrielernesto/back/src/assets/archivoCargaInicial.js';
    const rawData = fs.readFileSync(filePath, 'utf-8');

    let data: Omit<Product, 'id'>[] = [];
    try {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      data = JSON.parse(rawData);
    } catch (error) {
      console.error('Error al parsear el JSON:', error);
      return [];
    }

    const registros = data.map((producto) => ({ name: producto.category }));
    console.log('Valores registros:', registros);
    //const valoresUnicos = Array.from(
    //   new Set(data.map((producto) => producto.category)),
    // );
    // const registros = categorias.map((name) => ({ name }));
    // console.log('Valores registros:', registros);

    await this.categoriesRepository
      .createQueryBuilder()
      .insert()
      .into(Category)
      .values(registros)
      .orIgnore()
      .execute();

    console.log('Registros insertados:', registros.length);
  }
}
