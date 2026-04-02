import { Module } from '@nestjs/common';
import { CustomersController } from './customers.controller';
import { CustomersService } from './customers.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Customer } from './entities/customer.entity/customer.entity';
import { EncryptionModule } from 'src/common/encryption/encryption.module';

@Module({
  imports: [TypeOrmModule.forFeature([Customer]), EncryptionModule],
  controllers: [CustomersController],
  providers: [CustomersService],
})
export class CustomersModule {}
