import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  UseGuards,
  Request,
} from '@nestjs/common';

import { ProduceService } from './produce.service.js';
import { CreateProduceDto } from './dto/create-produce.dto.js';
import { UpdateProduceDto } from './dto/update-produce.dto.js';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/roles.decorator.js';

@Controller('produce')
export class ProduceController {
  constructor(private produceService: ProduceService) {}

  @Get()
  findAll() {
    return this.produceService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.produceService.findOne(id);
  }

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('FARMER')
  create(@Body() dto: CreateProduceDto, @Request() req: any) {
    return this.produceService.create(dto, req.user.id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('FARMER')
  update(
    @Param('id') id: string,
    @Body() dto: UpdateProduceDto,
    @Request() req: any,
  ) {
    return this.produceService.update(id, req.user.id, dto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('FARMER')
  remove(@Param('id') id: string, @Request() req: any) {
    return this.produceService.remove(id, req.user.id);
  }
}
