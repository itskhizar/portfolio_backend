import { IsString, IsNotEmpty, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class LikeProjectDto {
  @ApiProperty({ example: 'browser-fingerprint-hash-xyz' })
  @IsString()
  @IsNotEmpty()
  visitor_fingerprint: string;

  @ApiProperty({ example: 'browser-fingerprint-hash-xyz', required: false })
  @IsString()
  @IsOptional()
  fingerprint?: string;
}
