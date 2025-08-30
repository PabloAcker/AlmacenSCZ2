import { IsNumber, IsInt, IsOptional } from 'class-validator';

export class UpdatePurchaseDto {
  @IsNumber()
  @IsOptional()
  total_amount?: number;

  @IsInt()
  @IsOptional()
  supplier_id?: number;

  @IsInt()
  @IsOptional()
  user_id?: number;
}