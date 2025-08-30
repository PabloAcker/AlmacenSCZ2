import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UserService } from 'src/users/users.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private readonly usuariosService: UserService,
    private readonly jwtService: JwtService,
  ) {}

  async validateUser(username: string, password_hash: string): Promise<any> {
    const user = await this.usuariosService.tenerUsuarioPorUsername(username);
    if (user && (await bcrypt.compare(password_hash, user.password_hash))) {
      console.log('User found and password matches:', user);
      const { password_hash, ...result } = user;
      return result;
    }
    console.log('failed to validate user:', username);
    return null;
  }

  async validateUserById(id: number): Promise<any> {
    const user = await this.usuariosService.obtenerUsuario(id);
    if (!user) {
      return null;
    }
    return user;
  }

  async login(user: any) {
    const payload = { username: user.username, sub: user.id };
    return {
      access_token: this.jwtService.sign(payload),
      role: user.role?.name || 'unknown',
      user_id: user.id,
    };
  }
}