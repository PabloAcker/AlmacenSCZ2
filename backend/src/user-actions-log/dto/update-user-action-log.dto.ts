import { IsString, IsInt, IsOptional } from 'class-validator';

export class UpdateUserActionLogDto {
  @IsString()
  @IsOptional()
  action?: string;

  @IsString()
  @IsOptional()
  table_name?: string;

  @IsInt()
  @IsOptional()
  record_id?: number;

  @IsInt()
  @IsOptional()
  user_id?: number;
}