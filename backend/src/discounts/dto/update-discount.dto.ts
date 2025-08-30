import { IsString, IsNumber, IsOptional } from 'class-validator';

export class UpdateDiscountDto {
  @IsString()
  @IsOptional()
  name?: string;

  @IsNumber()
  @IsOptional()
  amount?: number;

  @IsString()
  @IsOptional()
  description?: string;
}