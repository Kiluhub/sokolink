import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class MarketsService {
  constructor(private prisma: PrismaService) {}

  // Public: View all markets.
  async findAll() {
    return this.prisma.market.findMany({
      orderBy: {
        name: 'asc',
      },
    });
  }

  // Public: View one market and its recorded prices.
  async findOne(id: string) {
    const market = await this.prisma.market.findUnique({
      where: { id },
      include: {
        prices: {
          include: {
            produce: true,
          },
          orderBy: {
            recordedAt: 'desc',
          },
        },
      },
    });

    if (!market) {
      throw new NotFoundException('Market not found');
    }

    return market;
  }

  // Admin: Create a market.
  async create(name: string, location: string) {
    return this.prisma.market.create({
      data: {
        name,
        location,
      },
    });
  }

  // Admin: Delete a market.
  async remove(id: string) {
    const market = await this.prisma.market.findUnique({
      where: { id },
    });

    if (!market) {
      throw new NotFoundException('Market not found');
    }

    return this.prisma.market.delete({
      where: { id },
    });
  }
}
