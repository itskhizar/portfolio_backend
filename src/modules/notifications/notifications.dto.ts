import { IsEnum, IsString, IsUUID, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { NotificationType, NotificationTarget } from '../../common/enums';

export class CreateNotificationDto {
  @ApiProperty({ enum: NotificationType })
  @IsEnum(NotificationType)
  type: NotificationType;

  @ApiProperty({ example: 'e8f6d7a0-1234-4b9c-8f00-2c3d6d5f6789' })
  @IsUUID()
  target_user_id: string;

  @ApiProperty({ enum: NotificationTarget })
  @IsEnum(NotificationTarget)
  target: NotificationTarget;

  @ApiProperty({ example: 'New project request' })
  @IsString()
  title: string;

  @ApiProperty({ example: 'New project request submitted.', required: false })
  @IsString()
  @IsOptional()
  message?: string;

  @ApiProperty({ example: '/dashboard/requests', required: false })
  @IsString()
  @IsOptional()
  action_url?: string;

  @ApiProperty({ example: 'b8d3dc9a-5e2c-4f3b-9b36-96a0f3214a56', required: false })
  @IsUUID()
  @IsOptional()
  related_id?: string;
}

export class MarkNotificationReadDto {
  @ApiProperty({ example: true, required: false })
  @IsOptional()
  is_read?: boolean;
}
