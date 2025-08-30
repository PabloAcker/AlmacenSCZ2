import { IsEnum, IsNumber, IsInt } from 'class-validator';
import { PaymentType } from '../sale-payment.entity';

export class CreateSalePaymentDto {
  @IsEnum(PaymentType)
  payment_type: PaymentType;

  @IsNumber()
  amount: number;

  @IsInt()
  sale_id: number;
}