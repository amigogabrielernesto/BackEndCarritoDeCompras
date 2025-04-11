import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CloudinaryConfig } from '../../config/cloundinary';
import { Product } from 'src/entities/products.entity';
import { ProductsModule } from '../products/products.module';
import { FileUploaderController } from './fileUploader.controller';
import { CloudinaryFileUploadService } from './fileUploader.service';
import { CloudinaryFileUploadRepository } from './fileUploader.repository';
import { ProductsRepository } from '../products/products.repository';

@Module({
  imports: [ProductsModule],
  controllers: [FileUploaderController],
  providers: [
    CloudinaryConfig,
    CloudinaryFileUploadService,
    CloudinaryFileUploadRepository,
  ],
  exports: [CloudinaryFileUploadService, CloudinaryFileUploadRepository],
})
export class FileUploaderModule {}
