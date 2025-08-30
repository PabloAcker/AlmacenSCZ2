import { IsInt, IsNumber } from 'class-validator';

export class CreateSaleItemDto {
  @IsInt()
  quantity: number;

  @IsNumber()
  price: number;

  @IsInt()
  sale_id: number;

  @IsInt()
  product_id: number;
}