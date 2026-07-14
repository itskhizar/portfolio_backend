import { IsString, IsOptional, IsInt, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreatePhaseDto {
  @ApiProperty({ example: 1 })
  @IsInt()
  phase_number: number;

  @ApiProperty({ example: 'System Analysis' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ example: '🔍', required: false })
  @IsString()
  @IsOptional()
  icon?: string;

  @ApiProperty({ example: '#1E40AF', required: false })
  @IsString()
  @IsOptional()
  color_hex?: string;

  @ApiProperty({ example: 1, required: false })
  @IsInt()
  @IsOptional()
  display_order?: number;
}
