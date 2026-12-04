import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  UseGuards,
} from '@nestjs/common';

import { MarketPricesService } from './market-prices.service.js';
import { CreateMarketPriceDto } from './dto/create-market-price.dto.js';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/roles.decorator.js';

@Controller('market-prices')
export class MarketPricesController {
  constructor(
    private marketPricesService: MarketPricesService,
  ) {}

  @Get()
  findAll() {
    return this.marketPricesService.findAll();
  }

  @Get('compare/:produceId')
  comparePrices(@Param('produceId') produceId: string) {
    return this.marketPricesService.comparePrices(produceId);
  }

  @Get('history/:produceId')
  priceHistory(@Param('produceId') produceId: string) {
    return this.marketPricesService.priceHistory(produceId);
  }

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  create(@Body() dto: CreateMarketPriceDto) {
    return this.marketPricesService.create(dto);
  }
}
