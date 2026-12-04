import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateProduceDto } from './dto/create-produce.dto.js';
import { UpdateProduceDto } from './dto/update-produce.dto.js';

@Injectable()
export class ProduceService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateProduceDto, farmerId: string) {
    return this.prisma.produce.create({
      data: {
        ...dto,
        farmerId,
      },
    });
  }

  async findAll() {
    return this.prisma.produce.findMany({
      where: { isAvailable: true },
      include: {
        farmer: {
          select: { id: true, name: true, location: true },
        },
        category: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    const produce = await this.prisma.produce.findUnique({
      where: { id },
      include: { farmer: true, category: true },
    });

    if (!produce) {
      throw new NotFoundException('Produce not found');
    }

    return produce;
  }

  async update(
    id: string,
    farmerId: string,
    dto: UpdateProduceDto,
  ) {
    const produce = await this.findOne(id);

    if (produce.farmerId !== farmerId) {
      throw new ForbiddenException('You cannot update this listing');
    }

    return this.prisma.produce.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: string, farmerId: string) {
    const produce = await this.findOne(id);

    if (produce.farmerId !== farmerId) {
      throw new ForbiddenException('You cannot delete this listing');
    }

    return this.prisma.produce.delete({
      where: { id },
    });
  }
}
