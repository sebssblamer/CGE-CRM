import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { RefreshTokensService } from 'src/refresh-tokens/refresh-tokens.service';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
    private readonly refreshTokensService: RefreshTokensService,
  ) {}

  async login(email: string, password: string) {
    const user = await this.usersService.findByEmail(email);

    if (!user) {
      throw new UnauthorizedException('Usuario no existe');
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      throw new UnauthorizedException('Password incorrecto');
    }

    const payload = { sub: user.id, email: user.email };

    const accessToken = this.jwtService.sign(payload, {
      expiresIn: '1hr',
    });

    const refreshToken = this.jwtService.sign(payload, {
      expiresIn: '7d',
    });

    // 💾 Guardar refresh token en BD
    await this.refreshTokensService.createToken(user, refreshToken);

    return {
      access_token: accessToken,
      refresh_token: refreshToken,
    };
  }

  async refresh(userId: number, refreshToken: string) {
    // 1. Verificar que el token exista y no esté revocado
    const stored = await this.refreshTokensService.findValidToken(
      userId,
      refreshToken,
    );

    if (!stored) {
      throw new UnauthorizedException('Invalid refresh token');
    }

    // 2. Verificar JWT
    try {
      const payload = this.jwtService.verify(refreshToken);

      const newPayload = {
        sub: payload.sub,
        username: payload.username,
      };

      // 3. Generar nuevos tokens
      const newAccessToken = this.jwtService.sign(newPayload, {
        expiresIn: '1hr',
      });

      const newRefreshToken = this.jwtService.sign(newPayload, {
        expiresIn: '7d',
      });

      // 4. Revocar el anterior
      await this.refreshTokensService.revokeToken(stored.id);

      // 5. Guardar nuevo
      const user = await this.usersService.findByID(userId);

      if (!user) {
        throw new UnauthorizedException('Usuario no existe');
      }

      await this.refreshTokensService.createToken(user, newRefreshToken);

      return {
        accessToken: newAccessToken,
        refreshToken: newRefreshToken,
      };
    } catch (error) {
      throw new UnauthorizedException('Invalid or expired token');
    }
  }
}
