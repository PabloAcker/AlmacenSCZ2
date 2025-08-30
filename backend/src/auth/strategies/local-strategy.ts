import { PassportStrategy } from "@nestjs/passport";
import { Strategy } from "passport-local";
import { AuthService } from "../auth.service";
import { Injectable, UnauthorizedException } from "@nestjs/common";

@Injectable()
export class LocalStrategy extends PassportStrategy(Strategy) {
  constructor(private readonly authService: AuthService) {
    super({
      usernameField: 'username', // Match the JSON field
      passwordField: 'password_hash', // Match the JSON field
    });
  }

  async validate(username: string, password_hash: string) {
    const usuario = await this.authService.validateUser(username, password_hash);
    if (!usuario) {
      throw new UnauthorizedException('Usuario no válido');
    }
    return usuario;
  }
}