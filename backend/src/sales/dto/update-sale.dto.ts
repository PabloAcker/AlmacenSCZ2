import { IsNumber, IsInt, IsOptional } from 'class-validator';

export class UpdateSaleDto {
  @IsNumber()
  @IsOptional()
  total?: number;

  @IsInt()
  @IsOptional()
  client_id?: number;

  @IsInt()
  @IsOptional()
  discount_id?: number;

  @IsInt()
  @IsOptional()
  user_id?: number;
}