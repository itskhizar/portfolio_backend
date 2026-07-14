import { IsUUID, IsString, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateClientPortalMessageDto {
  @ApiProperty({ example: 'd4f4c5d3-3b7e-4efa-b0c6-1b9a5c6e8f4a' })
  @IsUUID()
  project_id: string;

  @ApiPropertyOptional({ example: 'b7c3d1e9-2f0a-4c3b-8e77-0d9f3e8c1a2b' })
  @IsUUID()
  @IsOptional()
  sender_id?: string;

  @ApiPropertyOptional({ example: 'f8d7c4b6-5e3a-4b9a-925c-1d2e3f4a5b6c' })
  @IsUUID()
  @IsOptional()
  recipient_id?: string;

  @ApiPropertyOptional({ example: 'Hi, please review the latest milestone update.' })
  @IsString()
  @IsOptional()
  message?: string;

  @ApiPropertyOptional({ example: 'Hi, please review the latest milestone update.' })
  @IsString()
  @IsOptional()
  content?: string;
}
