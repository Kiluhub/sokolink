
import {
  Injectable,
  BadRequestException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateOrderDto } from './dto/create-order.dto.js';

@Injectable()
export class OrdersService {
  constructor(private prisma: PrismaService) {}

  // BUYER: Place an order and deduct available stock.
  async create(buyerId: string, dto: CreateOrderDto) {
    if (!dto.items || dto.items.length === 0) {
      throw new BadRequestException(
        'An order must contain at least one item',
      );
    }

    const quantities = new Map<string, number>();

    for (const item of dto.items) {
      quantities.set(
        item.produceId,
        (quantities.get(item.produceId) ?? 0) + item.quantity,
      );
    }

    return this.prisma.$transaction(async (tx) => {
      let totalAmount = new Prisma.Decimal(0);

      const orderItems: {
        produceId: string;
        quantity: number;
        unitPrice: Prisma.Decimal;
      }[] = [];

      for (const [produceId, quantity] of quantities) {
        const produce = await tx.produce.findUnique({
          where: { id: produceId },
        });

        if (!produce || !produce.isAvailable) {
          throw new BadRequestException(
            `Produce ${produceId} is unavailable`,
          );
        }

        const stockUpdate = await tx.produce.updateMany({
          where: {
            id: produceId,
            isAvailable: true,
            quantity: { gte: quantity },
          },
          data: {
            quantity: { decrement: quantity },
          },
        });

        if (stockUpdate.count === 0) {
          throw new BadRequestException(
            `Insufficient stock for ${produce.name}`,
          );
        }

        const remaining = await tx.produce.findUnique({
          where: { id: produceId },
          select: { quantity: true },
        });

        if (remaining?.quantity === 0) {
          await tx.produce.update({
            where: { id: produceId },
            data: { isAvailable: false },
          });
        }

        const unitPrice = new Prisma.Decimal(produce.price);

        totalAmount = totalAmount.add(
          unitPrice.mul(quantity),
        );

        orderItems.push({
          produceId,
          quantity,
          unitPrice,
        });
      }

      return tx.order.create({
        data: {
          buyerId,
          deliveryLocation: dto.deliveryLocation,
          totalAmount,
          items: {
            create: orderItems,
          },
        },
        include: {
          items: {
            include: {
              produce: true,
            },
          },
        },
      });
    });
  }

  // BUYER: View personal order history.
  async findMyOrders(buyerId: string) {
    return this.prisma.order.findMany({
      where: { buyerId },
      include: {
        items: {
          include: {
            produce: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  // FARMER: View orders containing their produce.
  async findFarmerOrders(farmerId: string) {
    return this.prisma.order.findMany({
      where: {
        items: {
          some: {
            produce: {
              farmerId,
            },
          },
        },
      },
      include: {
        buyer: {
          select: {
            id: true,
            name: true,
            phone: true,
            location: true,
          },
        },
        items: {
          include: {
            produce: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  // FARMER: Accept, reject, process or complete an order.
  async updateFarmerOrderStatus(
    orderId: string,
    farmerId: string,
    status: string,
  ) {
    return this.prisma.$transaction(async (tx) => {
      const order = await tx.order.findUnique({
        where: { id: orderId },
        include: {
          items: {
            include: {
              produce: true,
            },
          },
        },
      });

      if (!order) {
        throw new BadRequestException('Order not found');
      }

      const farmerItems = order.items.filter(
        (item) => item.produce.farmerId === farmerId,
      );

      if (farmerItems.length === 0) {
        throw new BadRequestException(
          'This order does not contain your produce',
        );
      }

      // Prevent one farmer from changing another farmer's order.
      if (farmerItems.length !== order.items.length) {
        throw new BadRequestException(
          'This order contains produce from multiple farmers',
        );
      }

      const allowedTransitions: Record<string, string[]> = {
        PENDING: ['ACCEPTED', 'REJECTED'],
        ACCEPTED: ['PROCESSING'],
        PROCESSING: ['COMPLETED'],
      };

      if (!allowedTransitions[order.status]?.includes(status)) {
        throw new BadRequestException(
          `Cannot change status from ${order.status} to ${status}`,
        );
      }

      // Restore stock when the farmer rejects an order.
      if (status === 'REJECTED') {
        for (const item of farmerItems) {
          await tx.produce.update({
            where: { id: item.produceId },
            data: {
              quantity: {
                increment: item.quantity,
              },
              isAvailable: true,
            },
          });
        }
      }

      return tx.order.update({
        where: { id: orderId },
        data: {
          status: status as any,
        },
      });
    });
  }
}
