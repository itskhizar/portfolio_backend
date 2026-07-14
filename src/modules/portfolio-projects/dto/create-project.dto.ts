import { IsString, IsOptional, IsArray, IsEnum, IsBoolean, IsInt, IsUUID } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { ProjectCategory } from '../../../common/enums';

export class CreatePortfolioProjectDto {
  @ApiProperty({ example: 'SaaS E-Commerce Platform' })
  @IsString()
  title: string;

  @ApiProperty({ example: 'A complete custom storefront and checkout pipeline.', required: false })
  @IsString()
  @IsOptional()
  short_description?: string;

  @ApiProperty({ example: 'Detailed description of development steps and technologies...', required: false })
  @IsString()
  @IsOptional()
  full_description?: string;

  @ApiProperty({ example: ['React', 'Next.js', 'NestJS', 'PostgreSQL'], required: false })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  tech_stack?: string[];

  @ApiProperty({ enum: ProjectCategory, default: ProjectCategory.WEB_APP })
  @IsEnum(ProjectCategory)
  @IsOptional()
  category?: ProjectCategory;

  @ApiProperty({ example: 'https://mysaas.com', required: false })
  @IsString()
  @IsOptional()
  live_url?: string;

  @ApiProperty({ example: 'https://github.com/myusername/saas', required: false })
  @IsString()
  @IsOptional()
  github_url?: string;

  @ApiProperty({ example: 'https://mysaas.com/thumbnail.png', required: false })
  @IsString()
  @IsOptional()
  thumbnail_url?: string;

  @ApiProperty({ example: ['https://mysaas.com/screenshot1.png'], required: false })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  gallery_urls?: string[];

  @ApiProperty({ default: false, required: false })
  @IsBoolean()
  @IsOptional()
  is_featured?: boolean;

  @ApiProperty({ default: false, required: false })
  @IsBoolean()
  @IsOptional()
  is_published?: boolean;

  @ApiProperty({ example: 0, required: false })
  @IsInt()
  @IsOptional()
  display_order?: number;

  @ApiProperty({ example: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', required: false })
  @IsUUID()
  @IsOptional()
  source_project_id?: string;
}
