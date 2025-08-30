import { IsNumber, IsInt, IsOptional } from 'class-validator';

export class CreatePurchaseDto {
  @IsNumber()
  @IsOptional()
  total_amount?: number;

  @IsInt()
  supplier_id: number;

  @IsInt()
  user_id: number;
}