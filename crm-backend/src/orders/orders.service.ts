import { Injectable, NotFoundException } from '@nestjs/common';
import { Order } from './entities/order.entity/order.entity';
import { Customer } from 'src/customers/entities/customer.entity/customer.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EncryptionService } from 'src/common/encryption/encryption.service';
import { CreateOrderDto } from 'src/DTO/create-order.dto';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private readonly repo: Repository<Order>,

    @InjectRepository(Customer)
    private readonly customerRepo: Repository<Customer>, // 👈 AQUÍ
    private readonly encryptionService: EncryptionService,
  ) {}

  async create(dto: CreateOrderDto): Promise<Order> {
    const customer = await this.customerRepo.findOne({
      where: { id: dto.customerId },
    });

    if (!customer) {
      throw new Error(`Customer with id ${dto.customerId} not found`);
    }

    const encryptedNotes = dto.notasInternas
      ? this.encryptionService.encrypt(dto.notasInternas)
      : null;

    const order = this.repo.create({
      customer,
      total: dto.total,
      status: dto.status,
      notasInternas: encryptedNotes,
    });

    return await this.repo.save(order);
  }

  async findByCustomer(customerId: number) {
    const orders = await this.repo.find({
      where: {
        customer: { id: customerId },
      },
    });

    return orders.map((o) => ({
      ...o,
      notasInternas:
        o.notasInternas && o.notasInternas.includes(':')
          ? this.encryptionService.decrypt(o.notasInternas)
          : o.notasInternas,
    }));
  }

  async findAll(): Promise<Order[]> {
    const orders = await this.repo.find();

    return orders.map((o) => ({
      ...o,
      notasInternas:
        o.notasInternas && o.notasInternas.includes(':')
          ? this.encryptionService.decrypt(o.notasInternas)
          : o.notasInternas,
    }));
  }

  async findOne(id: number): Promise<Order> {
    const order = await this.repo.findOne({
      where: { id },
      relations: ['customer'],
    });

    if (!order) {
      throw new Error(`Order with id ${id} not found`);
    }

    order.notasInternas =
      order.notasInternas && order.notasInternas.includes(':')
        ? this.encryptionService.decrypt(order.notasInternas)
        : order.notasInternas;

    return order;
  }

  async update(id: number, data: { status?: string; notasInternas?: string }) {
    const order = await this.repo.findOne({
      where: { id },
    });

    if (!order) {
      throw new NotFoundException('Orden no encontrada.');
    }

    if (data.status) {
      order.status = data.status;
    }

    if (data.notasInternas) {
      order.notasInternas = this.encryptionService.encrypt(data.notasInternas);
    }

    return await this.repo.save(order);
  }
}
