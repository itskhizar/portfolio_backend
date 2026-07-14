import { IsString, IsEnum, IsInt, Min, Max, IsOptional, IsBoolean } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { SkillCategory } from '../../../common/enums';

export class CreateSkillDto {
  @ApiProperty({ example: 'React' })
  @IsString()
  name: string;

  @ApiProperty({ enum: SkillCategory })
  @IsEnum(SkillCategory)
  category: SkillCategory;

  @ApiProperty({ example: 5 })
  @IsInt()
  @Min(1)
  @Max(5)
  proficiency_level: number;

  @ApiProperty({ example: 'https://example.com/icons/react.svg' })
  @IsString()
  @IsOptional()
  icon_url?: string;

  @ApiProperty({ example: 1 })
  @IsInt()
  @IsOptional()
  display_order?: number;

  @ApiProperty({ default: true })
  @IsBoolean()
  @IsOptional()
  is_active?: boolean;
}
