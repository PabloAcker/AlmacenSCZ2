import { IsInt, IsNumber, IsOptional } from 'class-validator';

export class UpdateSaleItemDto {
  @IsInt()
  @IsOptional()
  quantity?: number;

  @IsNumber()
  @IsOptional()
  price?: number;

  @IsInt()
  @IsOptional()
  sale_id?: number;

  @IsInt()
  @IsOptional()
  product_id?: number;
}