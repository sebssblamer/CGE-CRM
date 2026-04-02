import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RefreshTokensService } from './refresh-tokens.service';
import { UsersModule } from '../users/users.module'; // si necesitas acceso a User entity
import { RefreshToken } from '../auth/entities/refresh-tokens.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([RefreshToken]),
    UsersModule, // necesario porque la entidad RefreshToken tiene ManyToOne a User
  ],
  providers: [RefreshTokensService],
  exports: [RefreshTokensService], // importante si lo vas a usar en AuthService
})
export class RefreshTokensModule {}
