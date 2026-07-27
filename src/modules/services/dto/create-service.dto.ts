import { IsString, IsUUID, IsOptional, IsNumber, IsInt, IsBoolean } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateServiceDto {
  @ApiProperty({ example: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', required: false })
  @IsUUID()
  @IsOptional()
  category_id?: string;

  @ApiProperty({ example: 'Full-Stack Web Application Development' })
  @IsString()
  name: string;

  @ApiProperty({ example: 'Building custom backend APIs and frontend dashboards.' })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ example: 1500.00 })
  @IsNumber()
  @IsOptional()
  price_from?: number;

  @ApiProperty({ example: 'https://example.com/icons/api.svg' })
  @IsString()
  @IsOptional()
  icon_url?: string;

  @ApiProperty({ example: 1 })
  @IsInt()
  @IsOptional()
  display_order?: number;

  @ApiProperty({ default: true })
  @IsBoolean()
  @IsOptional()
  is_active?: boolean;
}
