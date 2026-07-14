import { IsEnum, IsOptional, IsString, IsUUID } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { AnalyticsEventType } from '../../common/enums';

export class CreateAnalyticsEventDto {
  @ApiProperty({ enum: AnalyticsEventType, example: AnalyticsEventType.PAGE_VIEW })
  @IsEnum(AnalyticsEventType)
  event_type: AnalyticsEventType;

  @ApiPropertyOptional({ example: '/projects' })
  @IsOptional()
  @IsString()
  page_path?: string;

  @ApiPropertyOptional({ example: 'e8f6d7a0-1234-4b9c-8f00-2c3d6d5f6789' })
  @IsOptional()
  @IsUUID()
  related_id?: string;

  @ApiPropertyOptional({ example: 'visitor-abc123' })
  @IsOptional()
  @IsString()
  visitor_fingerprint?: string;

  @ApiPropertyOptional({ example: '127.0.0.1' })
  @IsOptional()
  @IsString()
  ip_address?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  user_agent?: string;

  @ApiPropertyOptional({ example: 'https://google.com' })
  @IsOptional()
  @IsString()
  referrer?: string;
}
