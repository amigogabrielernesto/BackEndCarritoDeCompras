import {
  Controller,
  Post,
  Param,
  UploadedFile,
  UseInterceptors,
  ParseUUIDPipe,
  ParseFilePipe,
  FileTypeValidator,
  MaxFileSizeValidator,
  UseGuards,
} from '@nestjs/common';

import { FileInterceptor } from '@nestjs/platform-express';
import { CloudinaryFileUploadService } from './fileUploader.service';
import { ProductsRepository } from '../products/products.repository';
import { AuthGuard } from '../auth/auth.guards';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

@Controller('files')
@ApiTags('Products')
export class FileUploaderController {
  constructor(
    private readonly fileUploadService: CloudinaryFileUploadService,
    private readonly productsRepository: ProductsRepository,
  ) {}

  @Post('uploadImage/:prodId')
  //@ApiBearerAuth()
  @UseInterceptors(FileInterceptor('image'))
  //@UseGuards(AuthGuard)
  async uploadProductImage(
    @Param('prodId', ParseUUIDPipe) prodId: string,
    @UploadedFile(
      new ParseFilePipe({
        validators: [
          new FileTypeValidator({
            fileType: /^image\/(jpe?g|png|webp|gif|bmp|tiff?)$/i,
          }),
          new MaxFileSizeValidator({
            maxSize: 204800,
            message: 'Size bigger than 200Kb, must be less than that.',
          }),
        ],
      }),
    )
    file: Express.Multer.File,
  ): Promise<string> {
    return this.fileUploadService.uploadProductImage(file, prodId);
  }
}
