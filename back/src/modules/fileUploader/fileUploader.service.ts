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
    console.log(this.productsRepository);
    const producto = await this.productsRepository.getById(id);
    console.log(producto);
    const resultado = await this.fileUploadRepository.uploadImage(file);
    console.log(resultado);
    return this.productsRepository.putById(id, { imgUrl: resultado.url });
  }
}
