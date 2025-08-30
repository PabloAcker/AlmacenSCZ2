import { IsNumber, IsInt, IsOptional } from 'class-validator';

export class CreateSaleDto {
  @IsNumber()
  total: number;

  @IsInt()
  @IsOptional()
  client_id?: number;

  @IsInt()
  @IsOptional()
  discount_id?: number;

  @IsInt()
  user_id: number;
}