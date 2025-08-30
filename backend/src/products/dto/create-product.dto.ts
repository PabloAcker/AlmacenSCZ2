import { IsString, IsNumber, IsOptional, IsInt } from 'class-validator';

export class CreateProductDto {
  @IsString()
  name: string;

  @IsNumber()
  purchase_price: number;

  @IsNumber()
  sale_price: number;

  @IsString()
  @IsOptional()
  code?: string;

  @IsInt()
  @IsOptional()
  stock?: number;

  @IsOptional()
  expiration_date?: Date;

  @IsInt()
  category_id: number;

  @IsInt()
  unit_id: number;

  @IsInt()
  supplier_id: number;
}