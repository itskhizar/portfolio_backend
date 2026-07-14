import { IsString, IsOptional, IsInt, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateStrategyDto {
  @ApiProperty({ example: 'Use microservices for scalability' })
  @IsString()
  @IsNotEmpty()
  strategy_text: string;

  @ApiProperty({ required: false, example: 0 })
  @IsInt()
  @IsOptional()
  display_order?: number;
}
