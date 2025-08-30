// 1. Create a new DTO for the stored procedure-based sale
// File: create-sale-sp.dto.ts

import { IsInt, IsNumber, IsOptional, IsArray, ValidateNested, IsEnum, IsString } from 'class-validator';
import { Type } from 'class-transformer';

export class SaleItemDto {
  @IsInt()
  product_id: number;

  @IsInt()
  quantity: number;

  @IsNumber()
  price: number;
}

export enum PaymentType {
  CASH = 'cash',
  QR = 'qr',
  TRANSFER = 'transfer',
}

export class SalePaymentDto {
  @IsEnum(PaymentType)
  payment_type: PaymentType;

  @IsNumber()
  amount: number;
}

export class CreateSaleSPDto {
  @IsInt()
  user_id: number;

  @IsOptional()
  @IsString()
  client_nit?: string;

  @IsOptional()
  @IsString()
  client_name?: string;

  @IsOptional()
  @IsInt()
  discount_id?: number;

  @IsNumber()
  total: number;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => SaleItemDto)
  saleItems: SaleItemDto[];

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => SalePaymentDto)
  payments: SalePaymentDto[];
}
