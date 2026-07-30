import { IsString, IsOptional, IsBoolean, IsArray } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateBlogPostDto {
  @ApiProperty({ example: 'Launching a new SaaS' })
  @IsString()
  title: string;

  @ApiProperty({ example: 'launching-a-new-saas' })
  @IsString()
  slug: string;

  @ApiProperty({ example: 'A short summary of the blog post.', required: false })
  @IsString()
  @IsOptional()
  excerpt?: string;

  @ApiProperty({ example: '<p>Blog content</p>' })
  @IsString()
  body_html: string;

  @ApiProperty({ example: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c', required: false })
  @IsString()
  @IsOptional()
  cover_image_url?: string;

  @ApiProperty({ example: ['NestJS', 'Postgres'], required: false })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  tags?: string[];

  @ApiProperty({ example: true, required: false })
  @IsBoolean()
  @IsOptional()
  is_published?: boolean;

  @ApiProperty({ example: '2026-09-01T00:00:00Z', required: false })
  @IsOptional()
  published_at?: Date;
}

export class UpdateBlogPostDto {
  @ApiProperty({ example: 'Updated title', required: false })
  @IsString()
  @IsOptional()
  title?: string;

  @ApiProperty({ example: 'updated-slug', required: false })
  @IsString()
  @IsOptional()
  slug?: string;

  @ApiProperty({ example: 'Updated excerpt', required: false })
  @IsString()
  @IsOptional()
  excerpt?: string;

  @ApiProperty({ example: '<p>Updated content</p>', required: false })
  @IsString()
  @IsOptional()
  body_html?: string;

  @ApiProperty({ example: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c', required: false })
  @IsString()
  @IsOptional()
  cover_image_url?: string;

  @ApiProperty({ example: ['CMS'], required: false })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  tags?: string[];

  @ApiProperty({ example: true, required: false })
  @IsBoolean()
  @IsOptional()
  is_published?: boolean;

  @ApiProperty({ example: '2026-09-15T00:00:00Z', required: false })
  @IsOptional()
  published_at?: Date;
}

