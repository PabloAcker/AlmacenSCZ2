import { IsString, IsNumber, IsInt } from 'class-validator';

export class CreateExpenseDto {
  @IsString()
  description: string;

  @IsNumber()
  amount: number;

  @IsInt()
  user_id: number;

  @IsInt()
  supplier_id: number;
}