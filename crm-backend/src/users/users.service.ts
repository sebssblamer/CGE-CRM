import { Injectable, UseGuards } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';

import { User as UserIn } from './Interfaces/user.interface';
import { User } from './entities/user.entity/user.entity';
import { CreateUserDto } from '../DTO/create-user.dto';
import { JwtAuthGuard } from 'src/auth/jwt-auth/jwt-auth.guard';

@Injectable()
@UseGuards(JwtAuthGuard)
export class UsersService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  async createUser(createUserDto: CreateUserDto): Promise<User> {
    const { email, password } = createUserDto;

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = this.userRepository.create({
      email,
      password: hashedPassword,
    });

    return await this.userRepository.save(user);
  }

  async findByEmail(email: string): Promise<User | null> {
    return await this.userRepository.findOne({
      where: { email },
    });
  }

  async findByID(id: number): Promise<User | null> {
    return await this.userRepository.findOne({
      where: { id },
    });
  }

  getUsers(): UserIn[] {
    return [
      { id: 1, name: 'Juan' },
      { id: 2, name: 'Pedro' },
    ];
  }
}
