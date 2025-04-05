/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Product } from './product.interface';
import { Product as ProductEntity } from '../../entities/products.entity';
import * as fs from 'fs';

@Injectable()
export class ProductsDbService {
  constructor(
    @InjectRepository(ProductEntity)
    private productsRepository: Repository<ProductEntity>,
  ) {}

  async cargaInicialProductos(): Promise<string> {
    const filePath =
      'C:/Users/amigo/OneDrive/Documentos/GitHub/PM4BE-amigogabrielernesto/back/src/assets/archivoCargaInicial.js';
    const rawData = fs.readFileSync(filePath, 'utf-8');

    let data = [];
    try {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      data = JSON.parse(rawData);
    } catch (error) {
      console.error('Error al parsear el JSON:', error);
      //return [];
    }

    const registros = data.map((producto) => producto);
    console.log('Valores registros:', registros);

    await this.productsRepository
      .createQueryBuilder()
      .insert()
      .into(ProductEntity)
      .values(registros)
      .orIgnore()
      .execute();

    return `Registros insertados: ${registros.length}`;
  }
}
