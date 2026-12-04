import {
  IsUUID,
  IsNumber,
  IsOptional,
  IsString,
  IsNotEmpty,
  Min,
} from 'class-validator';

export class CreateMarketPriceDto {
  @IsUUID()
  produceId: string;

  @IsUUID()
  marketId: string;

  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0.01)
  price: number;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  source?: string;
}
