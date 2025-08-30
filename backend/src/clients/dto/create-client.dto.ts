import { IsString, IsOptional } from 'class-validator';

export class CreateClientDto {
  @IsString()
  @IsOptional()
  name?: string;

  @IsString()
  @IsOptional()
  nit?: string;
}