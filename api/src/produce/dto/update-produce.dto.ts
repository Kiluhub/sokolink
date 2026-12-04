import { PartialType } from '@nestjs/mapped-types';
import { CreateProduceDto } from './create-produce.dto.js';

export class UpdateProduceDto extends PartialType(CreateProduceDto) {}
