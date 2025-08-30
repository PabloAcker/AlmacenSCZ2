import { IsString, IsNumber, IsInt, IsOptional } from 'class-validator';

export class CreateCashMovementDto {
  @IsString()
  type: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsNumber()
  @IsOptional()
  amount?: number;

  @IsInt()
  session_id: number;
}