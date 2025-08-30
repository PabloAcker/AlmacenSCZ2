import { IsInt, IsString, IsOptional } from 'class-validator';

export class UpdateProductStockMovementDto {
  @IsInt()
  @IsOptional()
  quantity?: number;

  @IsString()
  @IsOptional()
  movement_type?: string;

  @IsString()
  @IsOptional()
  reason?: string;

  @IsInt()
  @IsOptional()
  product_id?: number;
}