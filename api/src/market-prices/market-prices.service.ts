import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';
import { CreateMarketPriceDto } from './dto/create-market-price.dto.js';

@Injectable()
export class MarketPricesService {
  constructor(private prisma: PrismaService) {}

  // ADMIN: Record a new market price.
  async create(dto: CreateMarketPriceDto) {
    return this.prisma.marketPrice.create({
      data: {
        produceId: dto.produceId,
        marketId: dto.marketId,
        price: dto.price,
        source: dto.source,
      },
      include: {
        produce: true,
        market: true,
      },
    });
  }

  // PUBLIC: View all recorded market prices.
  async findAll() {
    return this.prisma.marketPrice.findMany({
      include: {
        produce: true,
        market: true,
      },
      orderBy: {
        recordedAt: 'desc',
      },
    });
  }

  // PUBLIC: Compare prices for one produce item.
  async comparePrices(produceId: string) {
    const produce = await this.prisma.produce.findUnique({
      where: { id: produceId },
    });

    if (!produce) {
      throw new NotFoundException('Produce not found');
    }

    return this.prisma.marketPrice.findMany({
      where: { produceId },
      include: {
        market: true,
      },
      orderBy: {
        price: 'asc',
      },
    });
  }

  // PUBLIC: View price history.
  async priceHistory(produceId: string) {
    return this.prisma.marketPrice.findMany({
      where: { produceId },
      include: {
        market: true,
      },
      orderBy: {
        recordedAt: 'asc',
      },
    });
  }
}
