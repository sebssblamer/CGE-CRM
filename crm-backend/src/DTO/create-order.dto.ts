export class CreateOrderDto {
  customerId: number;
  total: number;
  status: string;
  notasInternas?: string;
}
