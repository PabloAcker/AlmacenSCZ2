import { IsInt, IsString, IsOptional } from 'class-validator';

export class CreateProductStockMovementDto {
  @IsInt()
  quantity: number;

  @IsString()
  movement_type: string;

  @IsString()
  @IsOptional()
  reason?: string;

  @IsInt()
  product_id: number;
}