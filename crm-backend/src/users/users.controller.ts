import { Body, Controller, Get, Post } from '@nestjs/common';
import { User as UserIn } from './Interfaces/user.interface';
import { UsersService } from './users.service';
import { User } from './entities/user.entity/user.entity';
import { CreateUserDto } from '../DTO/create-user.dto';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from 'src/auth/jwt-auth/jwt-auth.guard';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  @UseGuards(JwtAuthGuard)
  getUsers(): UserIn[] {
    return this.usersService.getUsers();
  }

  @Post()
  createUser(@Body() createUserDto: CreateUserDto): Promise<User> {
    return this.usersService.createUser(createUserDto);
  }
}
