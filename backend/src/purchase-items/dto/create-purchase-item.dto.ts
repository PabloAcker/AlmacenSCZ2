import { IsInt, IsNumber } from 'class-validator';

export class CreatePurchaseItemDto {
  @IsInt()
  quantity: number;

  @IsNumber()
  unit_price: number;

  @IsInt()
  purchase_id: number;

  @IsInt()
  product_id: number;
}