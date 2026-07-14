import { IsString, IsNotEmpty, IsOptional, IsDateString, IsInt } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateJourneyMilestoneDto {
  @ApiProperty({ example: 'Started Learning Web Development' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({ example: 'Began learning HTML, CSS, and JavaScript fundamentals.', required: false })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ example: '2021-01-01' })
  @IsDateString()
  @IsNotEmpty()
  milestone_date: string;

  @ApiProperty({ example: '📚', required: false })
  @IsString()
  @IsOptional()
  icon?: string;

  @ApiProperty({ example: 0, required: false })
  @IsInt()
  @IsOptional()
  display_order?: number;
}
