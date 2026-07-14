import { IsString, IsOptional, IsEmail, IsUUID, IsObject, IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { ProjectStatus } from '../../../common/enums';
import { toProjectStatus } from '../../../common/utils/status.util';

export class UpdateProjectRequestDto {
  @ApiProperty({ example: 'Acme Corp', required: false })
  @IsString()
  @IsOptional()
  client_name?: string;

  @ApiProperty({ example: 'hello@acme.com', required: false })
  @IsEmail()
  @IsOptional()
  client_email?: string;

  @ApiProperty({ example: '+1234567890', required: false })
  @IsString()
  @IsOptional()
  client_phone?: string;

  @ApiProperty({ example: 'Acme Inc', required: false })
  @IsString()
  @IsOptional()
  client_company?: string;

  @ApiProperty({ example: 'E-commerce redesign', required: false })
  @IsString()
  @IsOptional()
  project_title?: string;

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

  @ApiProperty({ example: 'Internal admin note', required: false })
  @IsString()
  @IsOptional()
  admin_notes?: string;

  @ApiProperty({ enum: ProjectStatus, required: false })
  @Transform(({ value }) => (value !== undefined ? toProjectStatus(value) : value))
  @IsEnum(ProjectStatus)
  @IsOptional()
  status?: ProjectStatus;
}
