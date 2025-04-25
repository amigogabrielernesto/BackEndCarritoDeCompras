import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CloudinaryFileUploadRepository } from './fileUploader.repository';
import { Product } from '../../entities/products.entity.js';
import { ProductsRepository } from '../../modules/products/products.repository';
import { Repository } from 'typeorm';

@Injectable()
export class CloudinaryFileUploadService {
  constructor(
    private readonly fileUploadRepository: CloudinaryFileUploadRepository,
    private readonly productsRepository: ProductsRepository,
  ) {}

  async uploadProductImage(
    file: Express.Multer.File,
    id: string,
  ): Promise<string> {
    const producto = await this.productsRepository.getById(id);
    const resultado = await this.fileUploadRepository.uploadImage(file);
    console.log(producto, resultado);
    return this.productsRepository.putImgUrl0ById(id, resultado.url);
  }
}
