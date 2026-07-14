import { IsString, IsOptional, IsInt, IsBoolean, IsArray } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateServiceCategoryDto {
  @ApiProperty({ example: 'Web Development' })
  @IsString()
  name: string;

  @ApiProperty({ example: 'web-development' })
  @IsString()
  slug: string;

  @ApiProperty({ example: 'Custom full-stack web applications' })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ example: 'https://example.com/icons/web.svg' })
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

  @ApiProperty({ example: [] })
  @IsArray()
  @IsOptional()
  intake_fields?: any[];
}
