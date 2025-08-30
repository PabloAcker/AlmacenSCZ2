import { IsString, IsInt } from 'class-validator';

export class CreateUserDto {
  @IsString()
  username: string;

  @IsString()
  password_hash: string;

  @IsInt()
  role_id: number;
}