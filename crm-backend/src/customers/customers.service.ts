import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Customer } from './entities/customer.entity/customer.entity';
import { CreateCustomerDto } from 'src/DTO/create-customer.dto';
import { EncryptionService } from 'src/common/encryption/encryption.service';

@Injectable()
export class CustomersService {
  constructor(
    @InjectRepository(Customer)
    private customerRepository: Repository<Customer>,
    private encryptionService: EncryptionService,
  ) {}

  async create(dto: CreateCustomerDto): Promise<Customer> {
    const encryptedAddress = dto.address
      ? this.encryptionService.encrypt(dto.address)
      : null;

    const encryptedRFC = dto.documentoFiscal
      ? this.encryptionService.encrypt(dto.documentoFiscal)
      : null;

    const customer = this.customerRepository.create({
      ...dto,
      address: encryptedAddress,
      documentoFiscal: encryptedRFC,
    });

    return await this.customerRepository.save(customer);
  }

  async findAll(): Promise<Customer[]> {
    const customers = await this.customerRepository.find();

    return customers.map((c) => ({
      ...c,
      address:
        c.address && c.address.includes(':')
          ? this.encryptionService.decrypt(c.address)
          : c.address,
      documentoFiscal:
        c.documentoFiscal && c.documentoFiscal.includes(':')
          ? this.encryptionService.decrypt(c.documentoFiscal)
          : c.documentoFiscal,
    }));
  }

  async update(id: number, dto: CreateCustomerDto) {
    const customer = await this.customerRepository.findOne({
      where: { id },
    });

    if (!customer) {
      throw new NotFoundException('Customer not found');
    }

    if (dto.name !== undefined) {
      customer.name = dto.name;
    }

    if (dto.email !== undefined) {
      customer.email = dto.email;
    }

    if (dto.phone !== undefined) {
      customer.phone = dto.phone;
    }

    if (dto.address !== undefined) {
      customer.address = dto.address
        ? this.encryptionService.encrypt(dto.address)
        : null;
    }

    if (dto.documentoFiscal !== undefined) {
      customer.documentoFiscal = dto.documentoFiscal
        ? this.encryptionService.encrypt(dto.documentoFiscal)
        : null;
    }

    const saved = await this.customerRepository.save(customer);

    return {
      ...saved,
      address: saved.address
        ? this.encryptionService.decrypt(saved.address)
        : null,
      documentoFiscal: saved.documentoFiscal
        ? this.encryptionService.decrypt(saved.documentoFiscal)
        : null,
    };
  }

  async remove(id: number) {
    const customer = await this.customerRepository.findOne({
      where: { id },
    });

    if (!customer) {
      throw new NotFoundException('Cliente no encontrado.');
    }

    await this.customerRepository.remove(customer);

    return {
      message: 'Customer deleted',
    };
  }
}
