import { Controller, Request, Post, UseGuards, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LocalAuthGuard } from './guards/local-auth.guard';
import { CreateUserDto } from 'src/users/dto/create-user.dto';
import { UserService } from 'src/users/users.service';
import * as bcrypt from 'bcrypt';
import { Public } from './public.decorator';

@Controller('auth')
export class AuthController {
  constructor(
    private authService: AuthService,
    private usuarioService: UserService,
  ) {}

  @Public()
  @UseGuards(LocalAuthGuard)
  @Post('login')
  async login(@Request() req) {
    return await this.authService.login(req.user);
  }

  @Public()
  @Post('register')
  async registerUser(@Body() crearUsuarioDto: CreateUserDto) {
    // Hash the password before passing to UserService
    const hashedPassword = await bcrypt.hash(crearUsuarioDto.password_hash, 10);
    const userDtoWithHashedPassword = {
      ...crearUsuarioDto,
      password_hash: hashedPassword,
      role: { id: crearUsuarioDto.role_id },
    };
    return await this.usuarioService.createUser(userDtoWithHashedPassword);
    }
}