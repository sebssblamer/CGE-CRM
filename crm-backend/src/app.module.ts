import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { CustomersModule } from './customers/customers.module';
import { EncryptionService } from './common/encryption/encryption.service';
import { ConfigModule } from '@nestjs/config';
import { EncryptionModule } from './common/encryption/encryption.module';
import { OrdersModule } from './orders/orders.module';
import { RefreshTokensModule } from './refresh-tokens/refresh-tokens.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRoot({
      type: 'mssql',
      host: 'REVISION-PC',
      port: 1433,
      username: 'sa',
      password: '12345678',
      database: 'cge_db',
      autoLoadEntities: true,
      synchronize: true,
      options: {
        encrypt: false,
        trustServerCertificate: true,
      },
    }),
    UsersModule,
    AuthModule,
    CustomersModule,
    EncryptionModule,
    OrdersModule,
    RefreshTokensModule,
  ],
  controllers: [AppController],
  providers: [AppService, EncryptionService],
})
export class AppModule {}
