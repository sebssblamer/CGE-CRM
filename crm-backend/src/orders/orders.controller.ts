import { Controller, Get, Post, Body, Param, UseGuards, Patch } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from 'src/DTO/create-order.dto';
import { JwtAuthGuard } from 'src/auth/jwt-auth/jwt-auth.guard';

@Controller('orders')
@UseGuards(JwtAuthGuard)
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  async create(@Body() CreateOrderDto: CreateOrderDto) {
    return await this.ordersService.create(CreateOrderDto);
  }

  @Get()
  async findAll() {
    return await this.ordersService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return await this.ordersService.findOne(+id); // +id convierte string a number
  }

  @Get('customer/:id')
  getByCustomer(@Param('id') id: string) {
    return this.ordersService.findByCustomer(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() body: { status?: string; notasInternas?: string },
  ) {
    return this.ordersService.update(+id, body);
  }
}
