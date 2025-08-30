import { IsString, IsOptional, IsInt, IsBoolean } from 'class-validator';

export class UpdateUserDto {
  @IsString()
  @IsOptional()
  username?: string;

  @IsString()
  @IsOptional()
  password_hash?: string;

  @IsInt()
  @IsOptional()
  role_id?: number;

  @IsBoolean()
  @IsOptional()
  active?: boolean;
}