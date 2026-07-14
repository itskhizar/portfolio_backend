import { IsString, IsOptional, IsEnum, IsEmail } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { AvailabilityStatus } from '../../../common/enums';

export class UpdateProfileDto {
  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  full_name?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  professional_title?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  tagline?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  bio?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  resume_url?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  profile_image_url?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  location?: string;

  @ApiPropertyOptional()
  @IsEmail()
  @IsOptional()
  email_public?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  whatsapp_number?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  linkedin_url?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  github_url?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  twitter_url?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  website_url?: string;

  @ApiPropertyOptional({ enum: AvailabilityStatus })
  @IsEnum(AvailabilityStatus)
  @IsOptional()
  availability_status?: AvailabilityStatus;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  cta_primary_label?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  cta_secondary_label?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  meta_title?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  meta_description?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  og_image_url?: string;
}
