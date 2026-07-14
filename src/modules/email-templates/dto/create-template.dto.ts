import { IsEnum, IsString, IsArray, IsBoolean, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { TemplateKey } from '../../../common/enums';

export class CreateEmailTemplateDto {
  @ApiProperty({ enum: TemplateKey })
  @IsEnum(TemplateKey)
  template_key: TemplateKey;

  @ApiProperty({ example: 'Welcome Email' })
  @IsString()
  name: string;

  @ApiProperty({ example: 'Welcome to our platform' })
  @IsString()
  subject: string;

  @ApiProperty({ example: '<h1>Hello {{name}}</h1>' })
  @IsString()
  body_html: string;

  @ApiProperty({ example: ['name', 'url'] })
  @IsArray()
  @IsString({ each: true })
  available_variables: string[];

  @ApiProperty({ default: true })
  @IsBoolean()
  @IsOptional()
  is_active?: boolean;
}
