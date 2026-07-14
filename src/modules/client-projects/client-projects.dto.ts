import { IsString, IsOptional, IsUUID, IsEnum, IsBoolean, IsInt, IsNumber, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { ProjectStatus } from '../../common/enums';
import { toProjectStatus } from '../../common/utils/status.util';

export class CreateClientProjectDto {
  @ApiProperty({ example: 'e8f6d7a0-1234-4b9c-8f00-2c3d6d5f6789', required: false })
  @IsUUID()
  @IsOptional()
  request_id?: string;

  @ApiProperty({ example: 'b3a7f8a9-9e23-4f6a-b1f1-123456789abc', required: false })
  @IsUUID()
  @IsOptional()
  client_id?: string;

  @ApiProperty({ example: 'New Client Portal Redesign', required: false })
  @IsString()
  @IsOptional()
  title?: string;

  @ApiProperty({ example: 'New Client Portal Redesign', required: false })
  @IsString()
  @IsOptional()
  project_title?: string;

  @ApiProperty({ example: 'Website redesign for the client portal and onboarding flow', required: false })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ enum: ProjectStatus, required: false })
  @Transform(({ value }) => (value !== undefined ? toProjectStatus(value) : value))
  @IsEnum(ProjectStatus)
  @IsOptional()
  status?: ProjectStatus;

  @ApiProperty({ example: 0, required: false })
  @IsInt()
  @IsOptional()
  completion_percentage?: number;

  @ApiProperty({ example: false, required: false })
  @IsBoolean()
  @IsOptional()
  is_published_to_portfolio?: boolean;

  @ApiProperty({ required: false })
  @IsOptional()
  start_date?: Date;

  @ApiProperty({ required: false })
  @IsOptional()
  end_date?: Date;

  @ApiProperty({ required: false })
  @IsOptional()
  estimated_end_date?: Date;

  @ApiProperty({ required: false })
  @IsNumber()
  @IsOptional()
  agreed_amount?: number;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  admin_notes?: string;
}

export class UpdateClientProjectDto {
  @ApiProperty({ example: 'Updated project name', required: false })
  @IsString()
  @IsOptional()
  title?: string;

  @ApiProperty({ example: 'Updated project name', required: false })
  @IsString()
  @IsOptional()
  project_title?: string;

  @ApiProperty({ example: 'Updated project description.', required: false })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ enum: ProjectStatus, required: false })
  @Transform(({ value }) => (value !== undefined ? toProjectStatus(value) : value))
  @IsEnum(ProjectStatus)
  @IsOptional()
  status?: ProjectStatus;

  @ApiProperty({ example: 20, required: false })
  @IsInt()
  @IsOptional()
  completion_percentage?: number;

  @ApiProperty({ example: true, required: false })
  @IsBoolean()
  @IsOptional()
  is_published_to_portfolio?: boolean;

  @ApiProperty({ required: false })
  @IsOptional()
  start_date?: Date;

  @ApiProperty({ required: false })
  @IsOptional()
  end_date?: Date;

  @ApiProperty({ required: false })
  @IsOptional()
  estimated_end_date?: Date;

  @ApiProperty({ required: false })
  @IsNumber()
  @IsOptional()
  agreed_amount?: number;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  admin_notes?: string;
}

export class CreateProjectMilestoneDto {
  @ApiProperty({ example: 'Design review' })
  @IsString()
  title: string;

  @ApiProperty({ example: 'Complete the initial design and handoff', required: false })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ example: '2026-06-30T00:00:00Z', required: false })
  @IsOptional()
  due_date?: Date;

  @ApiProperty({ example: 1, required: false })
  @IsInt()
  @IsOptional()
  display_order?: number;
}

export class UpdateProjectMilestoneDto {
  @ApiProperty({ example: 'Design review', required: false })
  @IsString()
  @IsOptional()
  title?: string;

  @ApiProperty({ example: 'Design and review updates', required: false })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ example: '2026-06-30T00:00:00Z', required: false })
  @IsOptional()
  due_date?: Date;

  @ApiProperty({ example: true, required: false })
  @IsBoolean()
  @IsOptional()
  is_completed?: boolean;

  @ApiProperty({ example: 1, required: false })
  @IsInt()
  @IsOptional()
  display_order?: number;

  @ApiProperty({ required: false })
  @IsOptional()
  completion_date?: Date;
}

export class CreateProjectStatusUpdateDto {
  @ApiProperty({ example: 'Development started' })
  @IsString()
  title: string;

  @ApiProperty({ example: 'The project has entered the development stage.' })
  @IsString()
  @IsOptional()
  details?: string;

  @ApiProperty({ example: 'The project has entered the development stage.', required: false })
  @IsString()
  @IsOptional()
  message?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  progress_at_time?: string;
}

export class CreateProjectFileDto {
  @ApiProperty({ example: 'wireframe.pdf' })
  @IsString()
  file_name: string;

  @ApiProperty({ example: 'https://storage.example.com/wireframe.pdf' })
  @IsString()
  file_url: string;

  @ApiProperty({ example: 'application/pdf', required: false })
  @IsString()
  @IsOptional()
  file_type?: string;

  @ApiProperty({ example: false, required: false })
  @IsBoolean()
  @IsOptional()
  is_deliverable?: boolean;
}

export class UpdateProjectFileDto {
  @ApiProperty({ example: false, required: false })
  @IsBoolean()
  @IsOptional()
  is_deliverable?: boolean;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  file_name?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  file_url?: string;
}
