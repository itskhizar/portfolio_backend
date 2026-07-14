import { IsString, IsOptional, IsEmail, IsUUID, IsObject } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateProjectRequestDto {
  @ApiProperty({ example: 'Acme Corp' })
  @IsString()
  client_name: string;

  @ApiProperty({ example: 'hello@acme.com' })
  @IsEmail()
  client_email: string;

  @ApiProperty({ example: '+1234567890', required: false })
  @IsString()
  @IsOptional()
  client_phone?: string;

  @ApiProperty({ example: 'Acme Inc', required: false })
  @IsString()
  @IsOptional()
  client_company?: string;

  @ApiProperty({ example: 'E-commerce redesign' })
  @IsString()
  project_title: string;

  @ApiProperty({ example: 'Build a modern storefront and customer portal', required: false })
  @IsString()
  @IsOptional()
  project_description?: string;

  @ApiProperty({ example: '$8,000 - $12,000', required: false })
  @IsString()
  @IsOptional()
  budget_range?: string;

  @ApiProperty({ example: '6 weeks', required: false })
  @IsString()
  @IsOptional()
  timeline_expectation?: string;

  @ApiProperty({ example: 'd3f69ea7-4b9b-4b3b-9b48-c8303807a7da', required: false })
  @IsUUID()
  @IsOptional()
  category_id?: string;

  @ApiProperty({ example: { platform: 'Shopify', integrations: ['Stripe'] }, required: false })
  @IsObject()
  @IsOptional()
  custom_field_data?: Record<string, any>;
}
