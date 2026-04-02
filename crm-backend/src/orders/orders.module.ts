import { Module } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { OrdersController } from './orders.controller';
import { Order } from './entities/order.entity/order.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Customer } from 'src/customers/entities/customer.entity/customer.entity';
import { EncryptionModule } from 'src/common/encryption/encryption.module';

@Module({
  imports: [TypeOrmModule.forFeature([Order, Customer]), EncryptionModule],
  providers: [OrdersService],
  controllers: [OrdersController],
})
export class OrdersModule {}
