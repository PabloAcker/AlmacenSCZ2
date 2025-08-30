import { IsEnum, IsNumber, IsInt, IsOptional } from 'class-validator';
import { PaymentType } from '../sale-payment.entity';

export class UpdateSalePaymentDto {
  @IsEnum(PaymentType)
  @IsOptional()
  payment_type?: PaymentType;

  @IsNumber()
  @IsOptional()
  amount?: number;

  @IsInt()
  @IsOptional()
  sale_id?: number;
}