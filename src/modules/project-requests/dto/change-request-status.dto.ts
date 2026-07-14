import { IsEnum, IsOptional, IsString, IsUUID } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { ProjectStatus } from '../../../common/enums';
import { toProjectStatus } from '../../../common/utils/status.util';

export class ChangeRequestStatusDto {
  @ApiProperty({ enum: ProjectStatus })
  @Transform(({ value }) => toProjectStatus(value))
  @IsEnum(ProjectStatus)
  status: ProjectStatus;

  @ApiProperty({ example: 'Approved and client account created', required: false })
  @IsString()
  @IsOptional()
  admin_notes?: string;

  @ApiProperty({ example: 'e8f6d7a0-1234-4b9c-8f00-2c3d6d5f6789', required: false })
  @IsUUID()
  @IsOptional()
  changed_by?: string;
}
