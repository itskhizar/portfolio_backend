import { IsString, IsEmail, IsOptional, IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { MessageSource } from '../../common/enums';

export class CreateContactMessageDto {
  @ApiProperty({ example: 'John Smith' })
  @IsString()
  name: string;

  @ApiProperty({ example: 'john@example.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'General inquiry' })
  @IsString()
  subject: string;

  @ApiProperty({ example: 'I would like to discuss a new project.' })
  @IsString()
  message: string;

  @ApiProperty({ enum: MessageSource, required: false })
  @IsEnum(MessageSource)
  @IsOptional()
  source?: MessageSource;
}

export class MarkContactMessageReadDto {
  @ApiProperty({ example: true })
  @IsOptional()
  is_read?: boolean;
}
