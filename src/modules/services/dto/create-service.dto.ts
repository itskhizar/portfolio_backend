import { IsString, IsUUID, IsOptional, IsNumber, IsInt, IsBoolean } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';

export class CreateServiceDto {
  @ApiProperty({ example: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', required: false })
  @IsUUID()
  @IsOptional()
  @Transform(({ value }) => (value === '' || value === null || value === undefined ? undefined : value))
  category_id?: string;

  @ApiProperty({ example: 'Full-Stack Web Application Development' })
  @IsString()
  name: string;

  @ApiProperty({ example: 'Building custom backend APIs and frontend dashboards.', required: false })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ example: 1500.00, required: false })
  @IsNumber()
  @IsOptional()
  @Type(() => Number)
  @Transform(({ value }) => (value === '' || value === null || value === undefined ? undefined : Number(value)))
  price_from?: number;

  @ApiProperty({ example: 7, required: false })
  @IsInt()
  @IsOptional()
  @Type(() => Number)
  @Transform(({ value }) => (value === '' || value === null || value === undefined ? undefined : parseInt(value, 10)))
  delivery_days?: number;

  @ApiProperty({ example: 'code', required: false })
  @IsString()
  @IsOptional()
  icon_url?: string;

  @ApiProperty({ example: 1, required: false })
  @IsInt()
  @IsOptional()
  @Type(() => Number)
  @Transform(({ value }) => (value === '' || value === null || value === undefined ? 0 : parseInt(value, 10)))
  display_order?: number;

  @ApiProperty({ default: true, required: false })
  @IsBoolean()
  @IsOptional()
  is_active?: boolean;
}
