import { IsInt, IsNumber, IsOptional } from 'class-validator';

export class UpdatePurchaseItemDto {
  @IsInt()
  @IsOptional()
  quantity?: number;

  @IsNumber()
  @IsOptional()
  unit_price?: number;

  @IsInt()
  @IsOptional()
  purchase_id?: number;

  @IsInt()
  @IsOptional()
  product_id?: number;
}