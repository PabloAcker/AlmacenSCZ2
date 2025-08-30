import { IsString, IsNumber, IsInt, IsOptional } from 'class-validator';

export class UpdateCashMovementDto {
  @IsString()
  @IsOptional()
  type?: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsNumber()
  @IsOptional()
  amount?: number;

  @IsInt()
  @IsOptional()
  session_id?: number;
}