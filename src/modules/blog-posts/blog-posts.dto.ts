import { IsString, IsOptional, IsBoolean, IsArray } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export const BLOG_CATEGORIES = [
  'Software Development',
  'Artificial Intelligence',
  'Web Development',
  'Backend Engineering',
  'Frontend Engineering',
  'Mobile Development',
  'Cloud & DevOps',
  'Cybersecurity',
  'Databases',
  'Technology Insights',
  'Project Case Studies',
  'Career & Freelancing',
  'Business Technology',
  'UI/UX Design',
  'Programming Tutorials',
];

export class CreateBlogPostDto {
  @ApiProperty({ example: 'How I Built a SaaS with NestJS' })
  @IsString()
  title: string;

  @ApiProperty({ example: 'saas-with-nestjs' })
  @IsString()
  slug: string;

  @ApiProperty({ example: 'Software Development', required: false })
  @IsString()
  @IsOptional()
  category?: string;

  @ApiProperty({ example: 'A short summary of the blog post.', required: false })
  @IsString()
  @IsOptional()
  excerpt?: string;

  @ApiProperty({ example: '<p>Blog content here</p>' })
  @IsString()
  body_html: string;

  @ApiProperty({ example: 'https://res.cloudinary.com/da8iwndzu/image/upload/portfolio/...', required: false })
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

  @ApiProperty({ example: 'AI & Automation', required: false })
  @IsString()
  @IsOptional()
  category?: string;

  @ApiProperty({ example: 'Updated excerpt', required: false })
  @IsString()
  @IsOptional()
  excerpt?: string;

  @ApiProperty({ example: '<p>Updated content</p>', required: false })
  @IsString()
  @IsOptional()
  body_html?: string;

  @ApiProperty({ example: 'https://res.cloudinary.com/da8iwndzu/image/upload/portfolio/...', required: false })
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
