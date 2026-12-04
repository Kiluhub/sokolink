
import {
  Controller,
  Get,
  Patch,
  Param,
  Body,
  UseGuards,
  Request,
} from '@nestjs/common';

import { OrdersService } from './orders.service.js';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/roles.decorator.js';
import { UpdateOrderStatusDto } from './dto/update-order-status.dto.js';

@Controller('orders')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('FARMER')
export class FarmerOrdersController {
  constructor(private ordersService: OrdersService) {}

  @Get('farmer-orders')
  findFarmerOrders(@Request() req: any) {
    return this.ordersService.findFarmerOrders(req.user.id);
  }

  @Patch(':id/status')
  updateStatus(
    @Param('id') id: string,
    @Body() dto: UpdateOrderStatusDto,
    @Request() req: any,
  ) {
    return this.ordersService.updateFarmerOrderStatus(
      id,
      req.user.id,
      dto.status,
    );
  }
}
