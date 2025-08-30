import { IsString, IsNumber, IsInt, IsOptional } from 'class-validator';

export class UpdateExpenseDto {
  @IsString()
  @IsOptional()
  description?: string;

  @IsNumber()
  @IsOptional()
  amount?: number;

  @IsInt()
  @IsOptional()
  user_id?: number;

  @IsInt()
  @IsOptional()
  supplier_id?: number;
}