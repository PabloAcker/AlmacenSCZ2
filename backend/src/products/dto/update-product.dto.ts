import { IsString, IsNumber, IsOptional, IsInt } from 'class-validator';

export class UpdateProductDto {
  @IsString()
  @IsOptional()
  name?: string;

  @IsNumber()
  @IsOptional()
  purchase_price?: number;

  @IsNumber()
  @IsOptional()
  sale_price?: number;

  @IsString()
  @IsOptional()
  code?: string;

  @IsInt()
  @IsOptional()
  stock?: number;

  @IsOptional()
  expiration_date?: Date;

  @IsInt()
  @IsOptional()
  category_id?: number;

  @IsInt()
  @IsOptional()
  unit_id?: number;

  @IsInt()
  @IsOptional()
  supplier_id?: number;
}