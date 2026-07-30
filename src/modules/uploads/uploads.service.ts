import { Injectable, BadRequestException } from '@nestjs/common';
import { v2 as cloudinary } from 'cloudinary';
import { Readable } from 'stream';
import * as fs from 'fs';

export interface FileBufferDto {
  buffer?: Buffer;
  path?: string;
  originalname?: string;
  mimetype?: string;
  size?: number;
}

@Injectable()
export class UploadsService {
  constructor() {
    cloudinary.config({
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME || 'da6iwndzu',
      api_key: process.env.CLOUDINARY_API_KEY || '253618236271969',
      api_secret: process.env.CLOUDINARY_API_SECRET || 'Q-8o3DSeYRluMRhONRVrJhlGUsE',
    });
  }

  async uploadImage(file: FileBufferDto, folder = 'portfolio'): Promise<{ url: string; public_id: string; size: number }> {
    if (!file) {
      throw new BadRequestException('No image file provided.');
    }

    let buffer: Buffer | null = file.buffer || null;
    if (!buffer && file.path && fs.existsSync(file.path)) {
      buffer = fs.readFileSync(file.path);
    }

    if (!buffer) {
      throw new BadRequestException('Image file buffer is empty or invalid.');
    }

    return new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder: folder || 'portfolio',
          resource_type: 'auto',
        },
        (error, result) => {
          if (error) {
            return reject(new BadRequestException(`Cloudinary upload failed: ${error.message}`));
          }
          if (!result) {
            return reject(new BadRequestException('Cloudinary upload returned empty result.'));
          }
          resolve({
            url: result.secure_url || result.url,
            public_id: result.public_id,
            size: result.bytes || file.size || 0,
          });
        },
      );

      const stream = new Readable();
      stream.push(buffer);
      stream.push(null);
      stream.pipe(uploadStream);
    });
  }
}
