import { IsNumber, IsInt, IsOptional } from 'class-validator';

export class UpdateCashRegisterSessionDto {
  @IsNumber()
  @IsOptional()
  opening_amount?: number;

  @IsNumber()
  @IsOptional()
  closing_amount?: number;

  @IsNumber()
  @IsOptional()
  difference?: number;

  @IsOptional()
  closed_at?: Date;

  @IsInt()
  @IsOptional()
  user_id?: number;
}