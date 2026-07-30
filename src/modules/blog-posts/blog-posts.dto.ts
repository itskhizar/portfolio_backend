import { IsString, IsOptional, IsBoolean, IsArray } from 'class-validator';
import { Transform } from 'class-transformer';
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

// Helper: convert null or empty string to undefined so @IsString doesn't reject them
const nullToUndefined = ({ value }: { value: any }) =>
  value === null || value === '' ? undefined : value;

export class CreateBlogPostDto {
  @ApiProperty({ example: 'How I Built a SaaS with NestJS' })
  @IsString()
  title: string;

  @ApiProperty({ example: 'saas-with-nestjs' })
  @IsString()
  slug: string;

  @ApiProperty({ example: 'Software Development', required: false })
  @Transform(nullToUndefined)
  @IsString()
  @IsOptional()
  category?: string;

  @ApiProperty({ example: 'A short summary of the blog post.', required: false })
  @Transform(nullToUndefined)
  @IsString()
  @IsOptional()
  excerpt?: string;

  @ApiProperty({ example: '<p>Blog content here</p>' })
  @IsString()
  body_html: string;

  @ApiProperty({ example: 'https://res.cloudinary.com/da6iwndzu/image/upload/portfolio/...', required: false })
  @Transform(nullToUndefined)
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
  @Transform(nullToUndefined)
  @IsString()
  @IsOptional()
  title?: string;

  @ApiProperty({ example: 'updated-slug', required: false })
  @Transform(nullToUndefined)
  @IsString()
  @IsOptional()
  slug?: string;

  @ApiProperty({ example: 'AI & Automation', required: false })
  @Transform(nullToUndefined)
  @IsString()
  @IsOptional()
  category?: string;

  @ApiProperty({ example: 'Updated excerpt', required: false })
  @Transform(nullToUndefined)
  @IsString()
  @IsOptional()
  excerpt?: string;

  @ApiProperty({ example: '<p>Updated content</p>', required: false })
  @Transform(nullToUndefined)
  @IsString()
  @IsOptional()
  body_html?: string;

  @ApiProperty({ example: 'https://res.cloudinary.com/da6iwndzu/image/upload/portfolio/...', required: false })
  @Transform(nullToUndefined)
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
