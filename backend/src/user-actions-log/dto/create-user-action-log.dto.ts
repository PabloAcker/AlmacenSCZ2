import { IsString, IsInt, IsOptional } from 'class-validator';

export class CreateUserActionLogDto {
  @IsString()
  action: string;

  @IsString()
  @IsOptional()
  table_name?: string;

  @IsInt()
  @IsOptional()
  record_id?: number;

  @IsInt()
  user_id: number;
}