import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { IsNull, Repository } from 'typeorm';
import { RefreshToken } from '../auth/entities/refresh-tokens.entity';
import { User } from 'src/users/entities/user.entity/user.entity';

@Injectable()
export class RefreshTokensService {
  constructor(
    @InjectRepository(RefreshToken)
    private readonly repo: Repository<RefreshToken>,
  ) {}

  async createToken(user: User, token: string) {
    const refresh = this.repo.create({ user, token });
    return await this.repo.save(refresh);
  }

  async revokeToken(id: number) {
    const token = await this.repo.findOne({ where: { id } });
    if (token) {
      token.revokedAt = new Date();
      await this.repo.save(token);
    }
  }

  async findValidToken(userId: number, token: string) {
    return this.repo.findOne({
      where: {
        user: { id: userId },
        token,
        revokedAt: IsNull(),
      },
    });
  }
}
