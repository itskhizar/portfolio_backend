import { IsString, IsOptional, IsUUID, IsEnum, IsArray, ValidateNested, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Type, Transform } from 'class-transformer';
import { InvoiceStatus } from '../../common/enums';
import { toInvoiceStatus } from '../../common/utils/status.util';

class InvoiceLineItemInput {
  @IsString()
  description: string;

  @IsNumber()
  quantity: number;

  @IsNumber()
  unit_price: number;
}

export class CreateInvoiceDto {
  @ApiProperty({ required: false })
  @IsUUID()
  @IsOptional()
  project_id?: string;

  @ApiProperty({ required: false })
  @IsUUID()
  @IsOptional()
  client_project_id?: string;

  @ApiProperty({ required: false })
  @IsUUID()
  @IsOptional()
  client_id?: string;

  @ApiProperty({ example: 'INV-2026-001' })
  @IsString()
  invoice_number: string;

  @ApiProperty({ enum: InvoiceStatus, required: false })
  @Transform(({ value }) => (value !== undefined ? toInvoiceStatus(value) : value))
  @IsEnum(InvoiceStatus)
  @IsOptional()
  status?: InvoiceStatus;

  @ApiProperty({ required: false })
  @IsOptional()
  due_date?: Date;

  @ApiProperty({ required: false })
  @IsOptional()
  issue_date?: Date;

  @ApiProperty({ required: false })
  @IsNumber()
  @IsOptional()
  tax_rate?: number;

  @ApiProperty({ required: false })
  @IsNumber()
  @IsOptional()
  discount_amount?: number;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  notes?: string;

  @ApiProperty({ required: false, type: [InvoiceLineItemInput] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => InvoiceLineItemInput)
  @IsOptional()
  line_items?: InvoiceLineItemInput[];
}

export class UpdateInvoiceDto {
  @ApiProperty({ example: 'INV-2026-002', required: false })
  @IsString()
  @IsOptional()
  invoice_number?: string;

  @ApiProperty({ enum: InvoiceStatus, required: false })
  @Transform(({ value }) => (value !== undefined ? toInvoiceStatus(value) : value))
  @IsEnum(InvoiceStatus)
  @IsOptional()
  status?: InvoiceStatus;

  @ApiProperty({ required: false })
  @IsOptional()
  due_date?: Date;

  @ApiProperty({ required: false })
  @IsUUID()
  @IsOptional()
  project_id?: string;

  @ApiProperty({ required: false })
  @IsUUID()
  @IsOptional()
  client_project_id?: string;

  @ApiProperty({ required: false })
  @IsNumber()
  @IsOptional()
  tax_rate?: number;

  @ApiProperty({ required: false })
  @IsNumber()
  @IsOptional()
  discount_amount?: number;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  notes?: string;

  @ApiProperty({ required: false, type: [InvoiceLineItemInput] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => InvoiceLineItemInput)
  @IsOptional()
  line_items?: InvoiceLineItemInput[];
}

export class CreateInvoiceItemDto {
  @ApiProperty({ example: 'Monthly support retainer' })
  @IsString()
  description: string;

  @ApiProperty({ example: 2 })
  quantity: number;

  @ApiProperty({ example: '1500.00' })
  unit_price: string | number;

  @ApiProperty({ example: 1, required: false })
  @IsOptional()
  display_order?: number;
}

export class UpdateInvoiceItemDto {
  @ApiProperty({ example: 'Updated item description', required: false })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ example: 2, required: false })
  @IsOptional()
  quantity?: number;

  @ApiProperty({ example: '1500.00', required: false })
  @IsOptional()
  unit_price?: string | number;

  @ApiProperty({ example: 1, required: false })
  @IsOptional()
  display_order?: number;
}
