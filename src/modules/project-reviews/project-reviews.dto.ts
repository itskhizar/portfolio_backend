import { IsString, IsEmail, IsOptional, IsUUID, IsEnum, IsInt } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { ReviewStatus } from '../../common/enums';

export class CreateProjectReviewDto {
  @ApiProperty({ example: 'Jane Doe' })
  @IsString()
  reviewer_name: string;

  @ApiProperty({ example: 'jane@example.com' })
  @IsEmail()
  reviewer_email: string;

  @ApiProperty({ example: 5 })
  @IsInt()
  rating: number;

  @ApiProperty({ example: 'Excellent experience and delivery.' })
  @IsString()
  comment: string;

  @ApiProperty({ example: 'f3d3b9e0-8c42-4f9b-9018-1a2b3c4d5e6f', required: false })
  @IsUUID()
  @IsOptional()
  source_project_id?: string;
}

export class ModerateProjectReviewDto {
  @ApiProperty({ enum: ReviewStatus })
  @IsEnum(ReviewStatus)
  status: ReviewStatus;

  @ApiProperty({ example: 'Great collaboration and timely delivery.', required: false })
  @IsString()
  @IsOptional()
  comment?: string;

  @ApiProperty({ example: true, required: false })
  @IsOptional()
  edited_by_admin?: boolean;
}
