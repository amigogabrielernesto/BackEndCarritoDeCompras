import { Injectable } from '@nestjs/common';
import { v2, UploadApiResponse } from 'cloudinary';
import * as toStream from 'buffer-to-stream';
import { Readable } from 'stream';

@Injectable()
export class CloudinaryFileUploadRepository {
  async uploadImage(file: Express.Multer.File): Promise<UploadApiResponse> {
    return new Promise((resolve, reject) => {
      const upload = v2.uploader.upload_stream(
        { resource_type: 'auto' },
        (error, result) => {
          if (error) {
            if (error instanceof Error) {
              // eslint-disable-next-line @typescript-eslint/prefer-promise-reject-errors
              reject(error);
            } else {
              reject(
                new Error('Cloudinary upload failed: ' + JSON.stringify(error)),
              );
            }
          } else if (result) {
            resolve(result);
          } else {
            reject(new Error('Unknown error uploading file to Cloudinary'));
          }
        },
      );

      // eslint-disable-next-line @typescript-eslint/no-unsafe-call
      (toStream(file.buffer) as Readable).pipe(upload);
    });
  }
}
