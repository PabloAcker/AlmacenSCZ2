import { IsNumber, IsInt, IsOptional } from 'class-validator';

export class CreateCashRegisterSessionDto {
  @IsNumber()
  @IsOptional()
  opening_amount?: number;

  @IsInt()
  user_id: number;
}