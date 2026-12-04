
import { Module } from '@nestjs/common';

import { OrdersController } from './orders.controller.js';
import { FarmerOrdersController } from './farmer-orders.controller.js';
import { OrdersService } from './orders.service.js';

@Module({
  controllers: [
    OrdersController,
    FarmerOrdersController,
  ],
  providers: [OrdersService],
})
export class OrdersModule {}

